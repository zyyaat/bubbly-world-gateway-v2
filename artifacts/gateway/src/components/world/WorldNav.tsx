import { worlds, type WorldId } from "@/data/products";
import { cn } from "@/lib/utils";

const accentRing: Record<string, string> = {
  berry: "bg-berry text-berry-foreground",
  mint: "bg-mint text-mint-foreground",
  sky: "bg-sky text-sky-foreground",
  sun: "bg-sun text-sun-foreground",
  grape: "bg-grape text-grape-foreground",
};

interface WorldNavProps {
  active: WorldId | null;
  onSelect: (id: WorldId | null) => void;
}

/** Left-side world navigation (horizontal chip rail on mobile). */
export function WorldNav({ active, onSelect }: WorldNavProps) {
  return (
    <nav
      aria-label="Worlds"
      className="pointer-events-auto lg:absolute lg:top-1/2 lg:left-5 lg:z-30 lg:-translate-y-1/2"
    >
      <ul className="bw-scroll flex gap-2 overflow-x-auto px-3 pb-1 lg:w-60 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0">
        {worlds.map((w) => {
          const isActive = active === w.id;
          return (
            <li key={w.id} className="shrink-0 lg:w-full">
              <button
                onClick={() => onSelect(isActive ? null : w.id)}
                aria-pressed={isActive}
                className={cn(
                  "glass-panel group flex w-full items-center gap-3 rounded-full py-2 pr-4 pl-2 text-left transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 lg:rounded-2xl lg:py-2.5",
                  isActive && "ring-2 ring-primary",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-lg shadow-bubble",
                    accentRing[w.accent],
                  )}
                >
                  {w.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-sm leading-tight font-bold whitespace-nowrap">
                    {w.name}
                  </span>
                  <span className="hidden text-xs text-muted-foreground lg:block">
                    {w.tagline}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
        {active && (
          <li className="shrink-0 lg:w-full">
            <button
              onClick={() => onSelect(null)}
              className="glass-panel w-full rounded-full px-4 py-2 font-display text-sm lg:rounded-2xl"
            >
              Show all worlds
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
}
