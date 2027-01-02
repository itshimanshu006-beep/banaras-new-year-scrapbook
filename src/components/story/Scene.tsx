import { useEffect, useRef } from "react";

import { people } from "@/lib/story-content";
import { cn } from "@/lib/utils";

import { Particles } from "./Particles";
import { Reveal } from "./Reveal";
import { Birds, Fog } from "./Winter";

type SceneProps = {
  image: string;
  alt: string;
  eyebrow: string;
  lines: string[];
  tone?: "light" | "dark";
  align?: "left" | "center";
  particles?: "petal" | "spark";
  /** A line the guide says, shown as a small speech bubble under the heading. */
  guideLine?: string;
  fog?: boolean;
  birds?: boolean;
  /** Glints on the river in the lower half of the picture. */
  water?: boolean;
  /** A wider, slower camera move: zoom with a gentle pan. */
  cinematic?: boolean;
};

// A tall section whose picture stays pinned while the reader scrolls past it.
export function Scene({ image, alt, eyebrow, lines, tone = "light", align = "left", particles, guideLine, fog, birds, water, cinematic }: SceneProps) {
  const dark = tone === "dark";
  const ref = useRef<HTMLElement>(null);

  // Writes how far the reader has scrolled through the scene (0 to 1) into --p,
  // which drives the slow zoom and the text drift in CSS.
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const travel = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / travel));
      node.style.setProperty("--p", progress.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={ref} className="relative h-[160svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <img src={image} alt={alt} loading="lazy" className={cn("absolute inset-0 size-full object-cover", cinematic ? "scene-image-cine" : "scene-image")} />
        {water && <div className="water-shimmer pointer-events-none absolute inset-x-0 top-[48%] h-[34%]" aria-hidden />}
        {fog && <Fog dark={dark} />}
        {birds && <Birds dark={dark} />}
        {particles && <Particles kind={particles} count={particles === "spark" ? 20 : 10} />}
        <div
          className={cn(
            "absolute inset-0 bg-linear-to-t to-transparent",
            // Phones show a narrow crop, so the wash behind the words is stronger there.
            "from-10% via-45% md:from-0% md:via-50%",
            dark ? "from-night via-night/75 md:from-night/95 md:via-night/40" : "from-background via-background/65 md:via-background/35",
          )}
        />
        <div
          className={cn(
            "relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-20 md:px-10 md:pb-24",
            dark && "text-night-foreground",
            align === "center" && "items-center text-center",
          )}
        >
          <Reveal className="scene-text">
            <p className={cn("font-hand text-2xl md:text-3xl", dark ? "text-gold" : "text-primary")}>{eyebrow}</p>
            <h2 className="mt-2 max-w-3xl text-4xl leading-tight font-medium md:text-6xl">
              {lines.map((line) => (
                <span key={line} className="block text-balance">
                  {line}
                </span>
              ))}
            </h2>
            {guideLine && (
              <p
                className={cn(
                  "mt-5 flex max-w-xl items-start gap-3 rounded-3xl rounded-bl-md px-4 py-3 text-left text-lg backdrop-blur-sm md:text-xl",
                  dark ? "bg-night-foreground/10" : "bg-card/85 shadow-paper",
                )}
              >
                <img
                  src={people.guide.portrait}
                  alt={people.guide.name}
                  loading="lazy"
                  className="size-10 shrink-0 rounded-full border-2 border-gold bg-card object-cover object-top"
                />
                <span>{guideLine}</span>
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
