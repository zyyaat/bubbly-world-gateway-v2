import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart";
import { CartSheet } from "@/components/world/CartSheet";
import { cn } from "@/lib/utils";

export function TopHud() {
  const { count, bump, registerCartTarget } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [popped, setPopped] = useState(false);
  const bagRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    registerCartTarget(bagRef.current);
  }, [registerCartTarget]);

  useEffect(() => {
    if (bump === 0) return;
    setPopped(true);
    const t = window.setTimeout(() => setPopped(false), 600);
    return () => window.clearTimeout(t);
  }, [bump]);

  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="pointer-events-auto mx-auto flex max-w-[1400px] items-start gap-3">
        {/* left controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Search treats"
            className="glass-panel size-10 rounded-full text-foreground hover:brightness-105 sm:size-11"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="size-4.5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Favorites"
            className="glass-panel hidden size-11 rounded-full text-foreground hover:brightness-105 sm:inline-flex"
          >
            <Heart className="size-4.5" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Account"
            className="glass-panel hidden size-11 rounded-full text-foreground hover:brightness-105 sm:inline-flex"
          >
            <User className="size-4.5" />
          </Button>
        </div>

        {/* centered brand */}
        <Link
          to="/"
          className="mx-auto flex flex-col items-center pt-0.5 text-center transition-transform hover:scale-[1.03]"
        >
          <span className="font-display text-2xl leading-none font-extrabold tracking-tight text-primary-foreground drop-shadow-[0_3px_0_oklch(0.62_0.19_355)] sm:text-4xl">
            Bubbly
            <span className="text-cream drop-shadow-[0_3px_0_oklch(0.62_0.19_355)]"> World</span>
          </span>
          <span className="mt-1 hidden text-[0.65rem] font-semibold tracking-[0.35em] text-foreground/70 uppercase sm:block">
            Sweet things, easy magic
          </span>
        </Link>

        {/* bag */}
        <Button
          ref={bagRef}
          variant="default"
          aria-label={`My Bag, ${count} items`}
          className={cn(
            "h-10 gap-2 rounded-full px-3 shadow-bubble sm:h-11 sm:px-5",
            popped && "animate-pop",
          )}
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag className="size-4.5" />
          <span className="hidden font-display text-base sm:inline">My Bag</span>
          <span className="ml-0.5 inline-flex min-w-6 items-center justify-center rounded-full bg-primary-foreground px-1.5 py-0.5 font-display text-xs font-bold text-primary">
            {count}
          </span>
        </Button>
      </div>

      {searchOpen && (
        <div className="pointer-events-auto mx-auto mt-3 max-w-md">
          <Input
            autoFocus
            placeholder="Search macarons, cookies, gift boxes…"
            className="glass-panel h-11 rounded-full border-0 px-5 text-base placeholder:text-muted-foreground"
          />
        </div>
      )}

      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </header>
  );
}
