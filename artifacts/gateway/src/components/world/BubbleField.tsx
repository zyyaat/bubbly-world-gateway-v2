import { useMemo } from "react";

interface BubbleFieldProps {
  count?: number;
  className?: string;
}

/** Ambient rising bubbles. Pure CSS transforms, no JS per frame. */
export function BubbleField({ count = 14, className }: BubbleFieldProps) {
  const bubbles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const size = 10 + ((i * 37) % 58);
        return {
          key: i,
          size,
          left: ((i * 61) % 97) + 1,
          delay: (i * 1.37) % 16,
          duration: 16 + ((i * 7) % 14),
          drift: ((i % 5) - 2) * 26,
          opacity: 0.35 + ((i % 4) * 0.14),
        };
      }),
    [count],
  );

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      {bubbles.map((b) => (
        <span
          key={b.key}
          className="bw-bubble"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            bottom: "-12vh",
            opacity: b.opacity,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
            ["--bw-drift" as string]: `${b.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
