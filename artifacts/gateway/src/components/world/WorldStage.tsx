import { useEffect, useRef, useState } from "react";
import { Sparkles, Zap } from "lucide-react";
import panorama from "@/assets/world-panorama.jpg";
import gateway from "@/assets/gateway.png";
import { BubbleField } from "@/components/world/BubbleField";
import { Button } from "@/components/ui/button";

interface WorldStageProps {
  onEnterWorld: () => void;
  onQuickOrder: () => void;
  activeWorldName?: string | undefined;
}

/** Central candy-world environment with layered parallax. */
export function WorldStage({ onEnterWorld, onQuickOrder, activeWorldName }: WorldStageProps) {
  const [p, setP] = useState({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        setP({
          x: (e.clientX / window.innerWidth - 0.5) * 2,
          y: (e.clientY / window.innerHeight - 0.5) * 2,
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const layer = (depth: number) => ({
    transform: `translate3d(${p.x * depth}px, ${p.y * depth}px, 0)`,
  });

  return (
    <section className="relative isolate flex min-h-[76vh] items-center justify-center overflow-hidden lg:min-h-[82vh]">
      {/* sky */}
      <div className="sky-gradient absolute inset-0 -z-30" />

      {/* far clouds */}
      <div className="absolute inset-0 -z-20 opacity-80" style={layer(-8)}>
        <div className="animate-drift absolute top-[12%] left-[8%] h-24 w-56 rounded-full bg-accent/70 blur-2xl" />
        <div className="animate-drift absolute top-[22%] right-[10%] h-28 w-72 rounded-full bg-card/80 blur-2xl" />
        <div className="animate-drift absolute top-[6%] left-[45%] h-20 w-48 rounded-full bg-accent/60 blur-2xl" />
      </div>

      {/* panorama */}
      <div className="absolute inset-x-[-4%] bottom-0 -z-20 h-[68%]" style={layer(-14)}>
        <img
          src={panorama}
          alt="The candy hills, cookie boulders and chocolate cliffs of Bubbly World"
          width={1920}
          height={1088}
          className="size-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_22%)]"
        />
      </div>

      <BubbleField className="-z-10" count={16} />

      {/* gateway + copy */}
      <div
        className="relative z-10 flex flex-col items-center px-4 pt-24 pb-10 text-center sm:pt-28"
        style={layer(10)}
      >
        <div className="relative">
          <div className="animate-float absolute inset-x-[18%] top-[10%] -z-10 aspect-square rounded-full bg-primary/35 blur-3xl" />
          <img
            src={gateway}
            alt="The Bubbly World gateway, a frosted candy arch"
            width={1024}
            height={1024}
            className="animate-float h-auto w-[260px] drop-shadow-[0_28px_40px_oklch(0.5_0.14_320/0.35)] sm:w-[340px] lg:w-[400px]"
          />
        </div>

        <div className="glass-panel mt-2 max-w-2xl rounded-4xl px-6 py-5 sm:px-10 sm:py-7">
          <h1 className="font-display text-3xl leading-tight font-extrabold text-balance sm:text-5xl">
            Step into the sweetest world,
            <span className="text-candy"> order in two taps</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-foreground/75 sm:text-base">
            {activeWorldName
              ? `You are exploring ${activeWorldName}.`
              : "Explore five candy worlds, or skip straight to the treats. No games required."}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="h-12 rounded-full px-7 font-display text-base" onClick={onEnterWorld}>
            <Sparkles className="size-4.5" />
            Enter the world
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="glass-panel h-12 rounded-full border-0 px-7 font-display text-base text-foreground"
            onClick={onQuickOrder}
          >
            <Zap className="size-4.5" />
            Quick Order
          </Button>
        </div>
      </div>
    </section>
  );
}
