import { useRef, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Heart, Minus, Plus, Star, Truck } from "lucide-react";
import { formatPrice, getProductBySlug, getWorld, products } from "@/data/products";
import { AddToBagButton } from "@/components/commerce/AddToBagButton";
import { ProductCard } from "@/components/commerce/ProductCard";
import { TopHud } from "@/components/world/TopHud";
import { BubbleField } from "@/components/world/BubbleField";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Treat not found — Bubbly World" }, { name: "robots", content: "noindex" }],
      };
    }
    const { product } = loaderData;
    const title = `${product.name} — Bubbly World`;
    return {
      meta: [
        { title },
        { name: "description", content: product.short },
        { property: "og:title", content: title },
        { property: "og:description", content: product.short },
      ],
    };
  },
  component: ProductDetail,
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const world = getWorld(product.world);
  const imgRef = useRef<HTMLImageElement>(null);
  const [qty, setQty] = useState(1);

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <div className="sky-gradient absolute inset-x-0 top-0 -z-20 h-[70vh]" />
      <BubbleField className="-z-10 h-[70vh]" count={10} />
      <TopHud />

      <div className="mx-auto max-w-[1200px] px-4 pt-28 pb-12 sm:pt-32">
        <Link
          to="/"
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80 hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to the world
        </Link>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-panel relative flex items-center justify-center rounded-4xl p-8">
            {product.badge && (
              <Badge className="absolute top-4 left-4 rounded-full px-3 py-1 font-display">
                {product.badge}
              </Badge>
            )}
            <img
              ref={imgRef}
              src={product.image}
              alt={product.name}
              width={512}
              height={512}
              className="animate-float h-auto w-[62%] max-w-xs object-contain drop-shadow-[0_24px_30px_oklch(0.5_0.14_320/0.3)]"
            />
          </div>

          <div className="glass-panel rounded-4xl p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              {world.emoji} {world.name}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="size-4 fill-sun text-sun" />
              <span className="font-semibold text-foreground">{product.rating}</span>
              <span>· {product.reviews} reviews</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {product.description}
            </p>

            <ul className="mt-4 flex flex-wrap gap-2">
              {product.notes.map((n) => (
                <li
                  key={n}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
                >
                  {n}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-4xl font-extrabold">
                {formatPrice(product.price * qty)}
              </span>
              {product.compareAt && (
                <span className="pb-1.5 text-sm text-muted-foreground line-through">
                  {formatPrice(product.compareAt * qty)}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="glass-panel flex items-center gap-2 rounded-full p-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 rounded-full"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus className="size-4" />
                </Button>
                <span className="min-w-6 text-center font-display text-lg">{qty}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-9 rounded-full"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                >
                  <Plus className="size-4" />
                </Button>
              </div>

              <AddToBagButton
                product={product}
                sourceRef={imgRef}
                qty={qty}
                size="lg"
                className="h-12 flex-1 px-8 text-base"
              />

              <Button
                variant="secondary"
                size="icon"
                aria-label="Save to favorites"
                className="glass-panel size-12 rounded-full border-0"
              >
                <Heart className="size-5" />
              </Button>
            </div>

            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Truck className="size-4" />
              Chilled delivery in 2–3 days · free over {formatPrice(60)}
            </p>
          </div>
        </div>

        <section className="mt-12">
          <h2 className="mb-3 px-1 font-display text-xl font-extrabold sm:text-2xl">
            More from the candy hills
          </h2>
          <div className="bw-scroll flex gap-4 overflow-x-auto pt-1 pb-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
