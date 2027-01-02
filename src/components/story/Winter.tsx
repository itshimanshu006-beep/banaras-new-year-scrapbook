import { cn } from "@/lib/utils";

// Light winter fog: two soft bands that drift slowly in opposite directions.
export function Fog({ dark = false }: { dark?: boolean }) {
  const band = dark ? "via-night-foreground/12" : "via-card/30";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className={cn("absolute -inset-x-1/4 top-[28%] h-[30%] bg-linear-to-t from-transparent to-transparent blur-2xl animate-fog", band)} />
      <div className={cn("absolute -inset-x-1/4 top-[52%] h-[26%] bg-linear-to-t from-transparent to-transparent blur-2xl animate-fog-reverse", band)} />
    </div>
  );
}

// Where each gull sits inside its flock: left %, top %, size in px.
const GULLS: [number, number, number][] = [
  [0, 40, 26],
  [16, 10, 20],
  [30, 55, 24],
  [46, 24, 18],
  [60, 62, 22],
  [76, 34, 20],
  [90, 8, 16],
];

function Flock({ className, delay }: { className: string; delay: number }) {
  return (
    <div className={cn("absolute left-0 h-24 w-56 animate-flock md:w-80", className)} style={{ animationDelay: `${delay}s` }}>
      {GULLS.map(([left, top, size], i) => (
        <svg
          key={left}
          viewBox="0 0 24 12"
          className="absolute animate-wing"
          style={{ left: `${left}%`, top: `${top}%`, width: size, animationDelay: `${(i * 0.13).toFixed(2)}s` }}
        >
          <path d="M1 8 Q6 1 12 7 Q18 1 23 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="7" r="1.4" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}

// Flocks of gulls crossing the sky, the way they do over the Ganga in winter.
export function Birds({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", dark ? "text-night-foreground/70" : "text-foreground/60")}
      aria-hidden
    >
      <Flock className="top-[12%]" delay={0} />
      <Flock className="top-[26%] scale-75" delay={-13} />
    </div>
  );
}
