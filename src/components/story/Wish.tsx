import { RotateCcw } from "lucide-react";
import { useState } from "react";

import { people, story } from "@/lib/story-content";
import { cn } from "@/lib/utils";

import { Flower } from "./Flower";
import { useJourney } from "./journey-context";
import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

function Portrait({ who, className }: { who: "guide" | "traveller"; className?: string }) {
  const person = people[who];
  return (
    <img
      src={person.portrait}
      alt={`Illustrated portrait of ${person.name}`}
      loading="lazy"
      className={cn("shrink-0 rounded-full border-2 border-gold bg-card object-cover object-top", className)}
    />
  );
}

export function Conversation() {
  const s = story.sunset;
  return (
    <section className="bg-night py-24 text-night-foreground md:py-32">
      <div className="mx-auto flex max-w-2xl flex-col gap-10 px-5">
        <Reveal>
          <p className="text-center font-hand text-3xl text-gold md:text-4xl">{s.aside}</p>
        </Reveal>
        <ul className="flex flex-col gap-5">
          {s.dialogue.map((line, i) => {
            const mine = line.speaker === "guide";
            return (
              <li key={line.text}>
                <Reveal delay={i * 150} className={cn("flex items-end gap-3", !mine && "flex-row-reverse")}>
                  <Portrait who={line.speaker} className="size-12" />
                  <div
                    className={cn(
                      "max-w-[75%] rounded-3xl px-5 py-3 text-lg",
                      mine
                        ? "rounded-bl-md bg-night-foreground/10"
                        : "rounded-br-md bg-primary text-primary-foreground",
                    )}
                  >
                    <p className="text-xs tracking-[0.2em] uppercase opacity-70">{people[line.speaker].name}</p>
                    <p>{line.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <Reveal>
          <p className="text-center text-2xl leading-relaxed text-balance italic md:text-3xl">{s.closing}</p>
        </Reveal>
      </div>
    </section>
  );
}

// Tiny flowers that drift on the river once the diya is afloat: left %, bottom %, delay in seconds.
const RIVER_FLOWERS: [number, number, number][] = [
  [22, 10, 0.5],
  [34, 24, 2],
  [47, 8, 3.5],
  [58, 20, 5],
  [70, 12, 7],
  [80, 26, 9],
];
const DIYA_SPARKS = [-22, -10, 2, 14, 24, -4];

export function Wish() {
  const { replay } = useJourney();
  const s = story.wish;
  const [lit, setLit] = useState(false);

  return (
    <section className="relative overflow-hidden bg-night pt-12 pb-16 text-night-foreground">
      <Particles kind="spark" count={lit ? 40 : 16} />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-5 text-center">
        <Reveal className="flex -space-x-3">
          <Portrait who="guide" className="size-20 md:size-24" />
          <Portrait who="traveller" className="size-20 md:size-24" />
        </Reveal>

        <Reveal>
          <h2 className="text-5xl leading-tight font-medium text-balance text-gold md:text-7xl">{s.heading}</h2>
        </Reveal>

        <Reveal className="flex flex-col gap-5">
          <p className="font-hand text-3xl leading-snug md:text-4xl">{s.opening}</p>
          {s.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-xl leading-relaxed text-night-foreground/85">
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal>
          <p className="text-3xl text-gold">{s.signoff}</p>
          <p className="mt-1 font-hand text-2xl">{s.from}</p>
        </Reveal>

        <Reveal className="mt-10 flex w-full flex-col items-center gap-5">
          <p className="font-hand text-3xl text-gold" aria-live="polite">
            {lit ? s.diyaAfter : s.diyaPrompt}
          </p>
          <div className="relative w-full overflow-hidden rounded-3xl shadow-paper">
            <img src={s.image} alt="" loading="lazy" className="aspect-[2.8/1] w-full object-cover object-bottom" />
            <div className={cn("absolute inset-0 bg-night/45 transition-opacity duration-1000", lit && "opacity-0")} />
            {lit && <div className="water-shimmer absolute inset-x-0 bottom-0 h-3/5" aria-hidden />}
            {lit &&
              RIVER_FLOWERS.map(([left, bottom, delay], i) => (
                <Flower
                  key={left}
                  className={cn("absolute size-4 animate-flower-drift md:size-5", i % 2 ? "text-primary" : "text-gold")}
                  style={{ left: `${left}%`, bottom: `${bottom}%`, animationDelay: `${delay}s` }}
                />
              ))}
            {/* The diya sails from the near bank to the far side once it is lit. */}
            <div className={cn("diya-voyage absolute", lit && "is-afloat")}>
              <span
                className={cn(
                  "absolute top-1/2 right-1/2 h-1.5 w-28 -translate-y-1/2 rounded-full bg-linear-to-l from-flame/80 to-transparent blur-sm transition-opacity duration-1000 md:w-44",
                  lit ? "opacity-100" : "opacity-0",
                )}
                aria-hidden
              />
              <button
                type="button"
                onClick={() => setLit(true)}
                aria-pressed={lit}
                aria-label={lit ? "The diya is lit" : "Light the diya"}
                className={cn(
                  "relative flex size-16 -translate-x-1/2 items-end justify-center rounded-full focus-visible:ring-3 focus-visible:ring-gold focus-visible:outline-hidden",
                  lit && "animate-diya-bob",
                )}
              >
                <span
                  className={cn(
                    "absolute -inset-6 rounded-full bg-flame/40 blur-2xl transition-opacity duration-1000",
                    lit ? "opacity-100 animate-glow-pulse" : "opacity-0",
                  )}
                  aria-hidden
                />
                {lit &&
                  DIYA_SPARKS.map((dx, i) => (
                    <span
                      key={dx}
                      className="absolute bottom-8 left-1/2 size-1.5 rounded-full bg-gold-soft animate-diya-spark"
                      style={{ marginLeft: dx, animationDelay: `${(i * 0.45).toFixed(2)}s` }}
                      aria-hidden
                    />
                  ))}
                <span
                  className={cn(
                    "absolute bottom-5 h-7 w-4 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-flame transition-all duration-700 animate-flame",
                    lit ? "scale-125 opacity-100 shadow-glow" : "scale-75 opacity-60",
                  )}
                  aria-hidden
                />
                <span className="h-5 w-12 rounded-b-full bg-primary shadow-paper" aria-hidden />
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={replay}
            className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-gold/70 px-6 py-3 text-lg text-gold transition duration-300 hover:bg-gold hover:text-night focus-visible:ring-3 focus-visible:ring-gold focus-visible:outline-hidden active:scale-95"
          >
            <RotateCcw className="size-5" aria-hidden />
            {s.replay}
          </button>
        </Reveal>

        <p className="mt-6 text-xs tracking-[0.4em] text-night-foreground/60 uppercase">{s.footer}</p>
      </div>
    </section>
  );
}
