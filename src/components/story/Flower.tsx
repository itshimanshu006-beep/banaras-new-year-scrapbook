import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

// A tiny five-petal flower; its colour comes from the text colour of the class passed in.
export function Flower({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-6", className)} {...(style ? { style } : {})} aria-hidden>
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse key={turn} cx="12" cy="6" rx="3.6" ry="5" fill="currentColor" transform={`rotate(${turn} 12 12)`} />
      ))}
      <circle cx="12" cy="12" r="3" className="fill-gold-soft" />
    </svg>
  );
}
