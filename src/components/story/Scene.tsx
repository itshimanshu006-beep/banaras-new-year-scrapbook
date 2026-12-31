import { cn } from "@/lib/utils";

import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

type SceneProps = {
  image: string;
  alt: string;
  eyebrow: string;
  lines: string[];
  tone?: "light" | "dark";
  align?: "left" | "center";
  particles?: "petal" | "spark";
};

// A tall section whose picture stays pinned while the reader scrolls past it.
export function Scene({ image, alt, eyebrow, lines, tone = "light", align = "left", particles }: SceneProps) {
  const dark = tone === "dark";
  return (
    <section className="relative h-[160svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <img src={image} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {particles && <Particles kind={particles} count={particles === "spark" ? 20 : 10} />}
        <div
          className={cn(
            "absolute inset-0 bg-linear-to-t to-transparent",
            dark ? "from-night/95 via-night/40" : "from-background via-background/35",
          )}
        />
        <div
          className={cn(
            "relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-20 md:px-10 md:pb-24",
            dark && "text-night-foreground",
            align === "center" && "items-center text-center",
          )}
        >
          <Reveal>
            <p className={cn("font-hand text-2xl md:text-3xl", dark ? "text-gold" : "text-primary")}>{eyebrow}</p>
            <h2 className="mt-2 max-w-3xl text-4xl leading-tight font-medium md:text-6xl">
              {lines.map((line) => (
                <span key={line} className="block text-balance">
                  {line}
                </span>
              ))}
            </h2>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
