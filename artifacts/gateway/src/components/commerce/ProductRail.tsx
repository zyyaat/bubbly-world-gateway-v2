import { products, worlds, type WorldId } from "@/data/products";
import { ProductCard } from "@/components/commerce/ProductCard";

interface ProductRailProps {
  activeWorld: WorldId | null;
}

export function ProductRail({ activeWorld }: ProductRailProps) {
  const list = activeWorld ? products.filter((p) => p.world === activeWorld) : products;
  const worldName = activeWorld ? worlds.find((w) => w.id === activeWorld)?.name : null;

  return (
    <section id="featured" className="relative z-20 pb-10">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5">
        <div className="mb-3 flex items-end justify-between gap-3 px-1">
          <div>
            <h2 className="font-display text-xl font-extrabold sm:text-2xl">
              {worldName ? `${worldName} treats` : "Featured Worlds"}
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Tap any treat for details — or add it straight to your bag.
            </p>
          </div>
          <span className="hidden text-xs text-muted-foreground sm:block">
            {list.length} treat{list.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="bw-scroll flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pt-1 pb-4 sm:gap-4">
          {list.map((p) => (
            <div key={p.id} className="snap-start">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
