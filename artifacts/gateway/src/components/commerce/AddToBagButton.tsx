import { useRef, type RefObject } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface AddToBagButtonProps {
  product: Product;
  /** element the flight animation starts from (usually the product image) */
  sourceRef?: RefObject<HTMLElement | null>;
  className?: string;
  size?: "sm" | "lg" | "default";
  label?: string;
  qty?: number;
}

export function AddToBagButton({
  product,
  sourceRef,
  className,
  size = "default",
  label = "Add to Bag",
  qty = 1,
}: AddToBagButtonProps) {
  const selfRef = useRef<HTMLButtonElement>(null);
  const { add } = useCart();

  return (
    <Button
      ref={selfRef}
      size={size}
      className={cn("rounded-full font-display", className)}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const source = sourceRef?.current ?? selfRef.current;
        add(product, qty, source?.getBoundingClientRect() ?? null, product.image);
        toast.success(`${product.name} added to your bag`);
      }}
    >
      <Plus className="size-4" />
      {label}
    </Button>
  );
}
