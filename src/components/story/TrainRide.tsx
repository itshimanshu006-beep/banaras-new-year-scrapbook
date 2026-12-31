import { story } from "@/lib/story-content";

import { Reveal } from "./Reveal";

export function TrainRide() {
  const s = story.train;
  return (
    <section id="train" className="mx-auto max-w-6xl scroll-mt-8 px-5 py-24 md:px-10 md:py-32">
      <Reveal>
        <p className="font-hand text-2xl text-primary">{s.eyebrow}</p>
        <h2 className="mt-3 max-w-2xl text-4xl leading-tight font-medium text-balance md:text-6xl">{s.text}</h2>
      </Reveal>

      <Reveal className="mt-12">
        <figure className="relative overflow-hidden rounded-3xl shadow-paper">
          <img src={s.image} alt={s.alt} loading="lazy" className="aspect-video w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night/85 to-transparent px-5 pt-16 pb-5 font-hand text-2xl text-night-foreground md:px-8 md:text-3xl">
            {s.guideLine}
          </figcaption>
        </figure>
      </Reveal>

      <Reveal className="mt-14">
        <p className="mb-4 text-center text-xs tracking-[0.4em] text-muted-foreground uppercase">{s.windowLabel}</p>
        <div
          role="img"
          aria-label={s.landscapeAlt}
          className="relative h-48 overflow-hidden rounded-[2rem] border-[6px] border-ganga shadow-paper md:h-72"
        >
          <div className="flex h-full w-max animate-landscape-pan">
            <img src={s.landscape} alt="" loading="lazy" className="h-full w-auto max-w-none" />
            {/* Mirrored copy, so the loop has no visible seam. */}
            <img src={s.landscape} alt="" loading="lazy" className="h-full w-auto max-w-none -scale-x-100" />
          </div>
          <span className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-ganga" aria-hidden />
        </div>
      </Reveal>
    </section>
  );
}
