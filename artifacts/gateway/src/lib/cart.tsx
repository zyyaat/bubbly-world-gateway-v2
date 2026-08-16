import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";

/**
 * COMMERCE STATE LAYER (local mock)
 * Local-only cart state with an API-shaped surface so it can later be
 * backed by the EVORA ecommerce backend. No visual logic lives here
 * except the cart-target registration used by the flight animation.
 */

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number, from?: DOMRect | null, image?: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  bump: number;
  registerCartTarget: (el: HTMLElement | null) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [bump, setBump] = useState(0);
  const targetRef = useRef<HTMLElement | null>(null);

  const registerCartTarget = useCallback((el: HTMLElement | null) => {
    targetRef.current = el;
  }, []);

  const flyToCart = useCallback((from: DOMRect, image: string) => {
    const target = targetRef.current;
    if (!target || typeof document === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = target.getBoundingClientRect();
    const node = document.createElement("img");
    node.src = image;
    node.alt = "";
    node.className = "bw-flyer";
    node.style.left = `${from.left + from.width / 2}px`;
    node.style.top = `${from.top + from.height / 2}px`;
    node.style.width = `${Math.min(from.width, 120)}px`;
    document.body.appendChild(node);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    requestAnimationFrame(() => {
      node.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.18) rotate(28deg)`;
      node.style.opacity = "0.15";
    });
    window.setTimeout(() => node.remove(), 720);
  }, []);

  const add = useCallback(
    (product: Product, qty = 1, from?: DOMRect | null, image?: string) => {
      if (from) flyToCart(from, image ?? product.image);
      window.setTimeout(
        () => {
          setLines((prev) => {
            const found = prev.find((l) => l.product.id === product.id);
            if (found) {
              return prev.map((l) =>
                l.product.id === product.id ? { ...l, qty: l.qty + qty } : l,
              );
            }
            return [...prev, { product, qty }];
          });
          setBump((b) => b + 1);
        },
        from ? 560 : 0,
      );
    },
    [flyToCart],
  );

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.product.id !== id)
        : prev.map((l) => (l.product.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);
    return { lines, count, subtotal, add, remove, setQty, clear, bump, registerCartTarget };
  }, [lines, add, remove, setQty, clear, bump, registerCartTarget]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
