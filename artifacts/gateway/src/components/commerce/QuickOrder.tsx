import { useState } from "react";
import { Zap } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { formatPrice, products } from "@/data/products";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

/** Zero-exploration path: pick treats from a plain list and go. */
export function QuickOrder({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { add } = useCart();
  const [picked, setPicked] = useState<Record<string, number>>({});

  const total = products.reduce((n, p) => n + (picked[p.id] ?? 0) * p.price, 0);
  const count = Object.values(picked).reduce((a, b) => a + b, 0);

  const toggle = (id: string, delta: number) =>
    setPicked((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-lg">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="flex items-center gap-2 font-display text-2xl">
            <Zap className="size-5 text-primary" />
            Quick Order
          </DialogTitle>
          <DialogDescription>
            No exploring needed. Pick quantities and add everything at once.
          </DialogDescription>
        </DialogHeader>

        <ul className="max-h-[46vh] overflow-y-auto px-6 py-4">
          {products.map((p) => (
            <li
              key={p.id}
              className="flex items-center gap-3 border-b border-border py-2.5 last:border-0"
            >
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                width={512}
                height={512}
                className="size-12 rounded-xl bg-muted object-contain"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base leading-tight">{p.name}</p>
                <p className="text-xs text-muted-foreground">{formatPrice(p.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full"
                  aria-label={`Remove one ${p.name}`}
                  onClick={() => toggle(p.id, -1)}
                >
                  −
                </Button>
                <span
                  className={cn(
                    "min-w-5 text-center text-sm font-semibold",
                    !picked[p.id] && "text-muted-foreground",
                  )}
                >
                  {picked[p.id] ?? 0}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  className="size-8 rounded-full"
                  aria-label={`Add one ${p.name}`}
                  onClick={() => toggle(p.id, 1)}
                >
                  +
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t border-border bg-card px-6 pt-4 pb-6">
          <Button
            size="lg"
            disabled={count === 0}
            className="w-full rounded-full font-display text-base"
            onClick={() => {
              products.forEach((p) => {
                const q = picked[p.id] ?? 0;
                if (q > 0) add(p, q);
              });
              toast.success(`${count} treat${count > 1 ? "s" : ""} added to your bag`);
              setPicked({});
              onOpenChange(false);
            }}
          >
            {count === 0
              ? "Pick at least one treat"
              : `Add ${count} to bag · ${formatPrice(total)}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
