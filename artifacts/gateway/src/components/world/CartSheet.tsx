import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export function CartSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { lines, subtotal, setQty, remove, count, clear } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 border-l-0 bg-card p-0 sm:max-w-md">
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="font-display text-2xl">My Bag</SheetTitle>
          <SheetDescription>
            {count === 0 ? "Your bag is empty — pick a treat." : `${count} treat${count > 1 ? "s" : ""} ready to travel.`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="candy-gradient flex size-16 items-center justify-center rounded-full text-primary-foreground">
                <ShoppingBag className="size-7" />
              </div>
              <p className="text-sm text-muted-foreground">
                Nothing here yet. The Featured Worlds rail is a good start.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => (
                <li
                  key={line.product.id}
                  className="flex gap-3 rounded-2xl border border-border bg-background/60 p-3"
                >
                  <img
                    src={line.product.image}
                    alt={line.product.name}
                    loading="lazy"
                    width={512}
                    height={512}
                    className="size-16 shrink-0 rounded-xl bg-muted object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base leading-tight">
                      {line.product.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatPrice(line.product.price)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8 rounded-full"
                        aria-label={`Decrease ${line.product.name}`}
                        onClick={() => setQty(line.product.id, line.qty - 1)}
                      >
                        <Minus className="size-3.5" />
                      </Button>
                      <span className="min-w-6 text-center text-sm font-semibold">
                        {line.qty}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="size-8 rounded-full"
                        aria-label={`Increase ${line.product.name}`}
                        onClick={() => setQty(line.product.id, line.qty + 1)}
                      >
                        <Plus className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="ml-auto size-8 rounded-full text-muted-foreground"
                        aria-label={`Remove ${line.product.name}`}
                        onClick={() => remove(line.product.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-border bg-card px-6 pt-4 pb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-display text-xl">{formatPrice(subtotal)}</span>
          </div>
          <Separator className="my-3" />
          <Button
            size="lg"
            className="w-full rounded-full text-base"
            onClick={() =>
              toast.success("Checkout is ready", {
                description: "Payments connect to the commerce backend later.",
              })
            }
          >
            Checkout
          </Button>
          {lines.length > 0 && (
            <button
              className="mt-3 w-full text-xs text-muted-foreground underline-offset-2 hover:underline"
              onClick={clear}
            >
              Empty bag
            </button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
