import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { formatPrice, getWorld, type Product } from "@/data/products";
import { AddToBagButton } from "@/components/commerce/AddToBagButton";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product }: { product: Product }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const world = getWorld(product.world);

  return (
    <article className="w-[228px] shrink-0 sm:w-[248px]">
      <Link
        to="/product/$slug"
        params={{ slug: product.slug }}
        className="glass-panel group block rounded-3xl p-3 transition-transform duration-200 hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <div className="relative overflow-hidden rounded-2xl bg-secondary/60">
          {product.badge && (
            <Badge className="absolute top-2 left-2 z-10 rounded-full px-2.5 py-0.5 font-display text-[0.7rem]">
              {product.badge}
            </Badge>
          )}
          <img
            ref={imgRef}
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={512}
            height={512}
            className="mx-auto h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <div className="px-1 pt-3">
          <p className="text-[0.7rem] font-semibold tracking-wide text-muted-foreground uppercase">
            {world.emoji} {world.name}
          </p>
          <h3 className="mt-0.5 truncate font-display text-lg leading-tight font-bold">
            {product.name}
          </h3>
          <p className="mt-0.5 line-clamp-2 min-h-9 text-xs text-muted-foreground">
            {product.short}
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-sun text-sun" />
            <span className="font-semibold text-foreground">{product.rating}</span>
            <span>({product.reviews})</span>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="font-display text-xl font-bold">
              {formatPrice(product.price)}
            </span>
            <AddToBagButton product={product} sourceRef={imgRef} size="sm" label="Add" />
          </div>
        </div>
      </Link>
    </article>
  );
}
