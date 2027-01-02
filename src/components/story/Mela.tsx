import { Gift } from "lucide-react";
import { useState } from "react";

import { story } from "@/lib/story-content";

import { Particles } from "./Particles";
import { Reveal } from "./Reveal";

export function Mela() {
  const [open, setOpen] = useState(false);
  const s = story.carnival;
  const gift = story.gift;

  return (
    <section className="relative overflow-hidden bg-night py-24 text-night-foreground md:py-32">
      <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-background/25 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-secondary/25 to-transparent" aria-hidden />
      <Particles kind="spark" count={18} />
      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <img
              src={s.image}
              alt={s.alt}
              loading="lazy"
              className="aspect-4/3 w-full rounded-3xl object-cover shadow-paper"
            />
          </Reveal>
          <Reveal delay={150}>
            <p className="font-hand text-2xl text-gold">{s.eyebrow}</p>
            <h2 className="mt-2 text-4xl font-medium md:text-5xl">{s.title}</h2>
            <ul className="mt-6 space-y-3 text-lg">
              {s.moments.map((moment) => (
                <li key={moment} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {moment}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-24 flex flex-col items-center gap-8 text-center">
          <p className="font-hand text-3xl text-gold md:text-4xl">{gift.prompt}</p>
          {open ? (
            <div className="flex max-w-md flex-col items-center gap-6 animate-pop-in">
              <div className="relative">
                <span className="absolute -inset-6 rounded-full bg-ganga/45 blur-3xl animate-glow-pulse" aria-hidden />
                <span className="absolute -inset-3 rounded-[2rem] bg-gold/35 blur-xl animate-glow-pulse" style={{ animationDelay: "-2s" }} aria-hidden />
                <img
                  src={gift.image}
                  alt={gift.alt}
                  width={900}
                  height={900}
                  className="relative aspect-square w-72 rounded-3xl border-2 border-gold/60 object-cover shadow-glow md:w-96"
                />
              </div>
              <p className="font-hand text-3xl text-gold">{gift.caption}</p>
              <p className="text-xl leading-relaxed italic">{gift.message}</p>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group flex flex-col items-center gap-4 rounded-2xl focus-visible:ring-3 focus-visible:ring-gold focus-visible:outline-hidden"
            >
              <span className="relative flex size-28 items-center justify-center overflow-hidden rounded-2xl bg-primary shadow-glow animate-box-wiggle">
                <span className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-gold" aria-hidden />
                <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-gold" aria-hidden />
                <Gift className="relative size-9 text-primary-foreground" aria-hidden />
              </span>
              <span className="rounded-full border border-night-foreground/40 px-5 py-1.5 text-base transition group-hover:bg-night-foreground/10">
                {gift.button}
              </span>
            </button>
          )}
        </Reveal>
      </div>
    </section>
  );
}
