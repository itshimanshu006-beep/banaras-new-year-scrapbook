import { cn } from "@/lib/utils";

// Positions come from the index, so the server and the browser draw the same thing.
export function Particles({ kind, count = 12 }: { kind: "petal" | "spark"; count?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={cn(
            "absolute block",
            kind === "petal"
              ? "-top-4 h-3 w-2 rounded-[60%_40%_60%_40%] bg-primary/70 animate-drift-down"
              : "bottom-0 size-1.5 rounded-full bg-gold shadow-glow animate-float-up",
          )}
          style={{
            left: `${(i * 37 + 11) % 100}%`,
            animationDelay: `${((i * 1.7) % 9).toFixed(1)}s`,
            animationDuration: `${(kind === "petal" ? 11 : 7) + (i % 5) * 2}s`,
          }}
        />
      ))}
    </div>
  );
}
