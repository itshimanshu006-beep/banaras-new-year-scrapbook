import { useState } from "react";

import { people, story } from "@/lib/story-content";
import { cn } from "@/lib/utils";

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

export function Wish() {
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
            <button
              type="button"
              onClick={() => setLit(true)}
              aria-pressed={lit}
              aria-label={lit ? "The diya is lit" : "Light the diya"}
              className="absolute bottom-[14%] left-[12%] flex size-16 -translate-x-1/2 items-end justify-center rounded-full focus-visible:ring-3 focus-visible:ring-gold focus-visible:outline-hidden"
            >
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
        </Reveal>

        <p className="mt-6 text-xs tracking-[0.4em] text-night-foreground/60 uppercase">{s.footer}</p>
      </div>
    </section>
  );
}
