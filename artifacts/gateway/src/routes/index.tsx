import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { TopHud } from "@/components/world/TopHud";
import { WorldNav } from "@/components/world/WorldNav";
import { WorldStage } from "@/components/world/WorldStage";
import { ProductRail } from "@/components/commerce/ProductRail";
import { QuickOrder } from "@/components/commerce/QuickOrder";
import { worlds, type WorldId } from "@/data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bubbly World — Candy Worlds Storefront" },
      {
        name: "description",
        content:
          "Explore five candy worlds and order macarons, cookies and gift boxes in two taps at Bubbly World.",
      },
      { property: "og:title", content: "Bubbly World — Candy Worlds Storefront" },
      {
        property: "og:description",
        content:
          "A living candy world storefront: Cookies World, Macaron Garden, Bubbly Lab, Gift Avenue and Limited Magic.",
      },
    ],
  }),
  component: Storefront,
});

function Storefront() {
  const [activeWorld, setActiveWorld] = useState<WorldId | null>(null);
  const [quickOrder, setQuickOrder] = useState(false);

  const activeName = activeWorld ? worlds.find((w) => w.id === activeWorld)?.name : undefined;

  const scrollToFeatured = () =>
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <TopHud />

      <div className="relative">
        <WorldStage
          onEnterWorld={scrollToFeatured}
          onQuickOrder={() => setQuickOrder(true)}
          activeWorldName={activeName}
        />
        <div className="hidden lg:block">
          <WorldNav
            active={activeWorld}
            onSelect={(id) => {
              setActiveWorld(id);
              if (id) scrollToFeatured();
            }}
          />
        </div>
      </div>

      <div className="relative z-20 -mt-4 lg:hidden">
        <WorldNav active={activeWorld} onSelect={setActiveWorld} />
      </div>

      <div className="mt-6">
        <ProductRail activeWorld={activeWorld} />
      </div>

      <footer className="pb-8 text-center text-xs text-muted-foreground">
        Bubbly World · handmade treats, delivered from the candy hills
      </footer>

      <QuickOrder open={quickOrder} onOpenChange={setQuickOrder} />
    </main>
  );
}
