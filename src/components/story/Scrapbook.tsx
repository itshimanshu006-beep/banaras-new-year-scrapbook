import { FolderHeart } from "lucide-react";

import { story } from "@/lib/story-content";
import { cn } from "@/lib/utils";

import { Flower } from "./Flower";
import { Reveal } from "./Reveal";

const TILTS = [-3, 2, -1.5, 3, -2, 1.5];

function Tape() {
  return <span className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-3 bg-gold/40" aria-hidden />;
}

export function Scrapbook() {
  const s = story.scrapbook;

  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <Reveal className="text-center">
          <p className="font-hand text-2xl text-primary">{s.eyebrow}</p>
          <h2 className="mt-2 text-4xl font-medium text-balance md:text-6xl">{s.title}</h2>
          <p className="mt-3 text-xl text-muted-foreground italic">{s.subtitle}</p>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 md:grid-cols-[1.15fr_1fr] md:gap-14">
          <Reveal>
            <figure className="relative -rotate-1 bg-card p-3 pb-4 shadow-paper md:p-4 md:pb-5">
              <Tape />
              <Flower className="absolute -top-4 -left-4 z-10 size-10 -rotate-12 text-primary" />
              <Flower className="absolute -right-3 -bottom-3 z-10 size-8 rotate-12 text-gold" />
              {/* preload="none": the video is fetched only when the visitor presses play. */}
              <video
                src={s.video.src}
                poster={s.video.poster}
                aria-label={s.video.label}
                controls
                loop
                playsInline
                preload="none"
                className="aspect-video w-full bg-muted object-cover"
              />
              <figcaption className="mt-3 text-center font-hand text-2xl leading-tight">{s.video.caption}</figcaption>
            </figure>
          </Reveal>
          <Reveal delay={150} className="text-center md:text-left">
            <p className="font-hand text-2xl text-primary">{s.video.eyebrow}</p>
            <h3 className="mt-1 text-3xl font-medium md:text-5xl">{s.video.title}</h3>
            <div className="mt-5 space-y-3 text-xl leading-relaxed">
              {s.video.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
          {s.photos.map((photo, i) => (
            <li key={photo.src}>
              <Reveal delay={(i % 3) * 120}>
                <figure
                  className="relative flex flex-col gap-3 bg-card p-2.5 pb-3 shadow-paper transition-transform duration-500 ease-out hover:z-10 hover:scale-105 hover:rotate-0 md:p-4 md:pb-5"
                  style={{ rotate: `${TILTS[i % TILTS.length] ?? 0}deg` }}
                >
                  <Tape />
                  <Flower
                    className={cn(
                      "absolute z-10 size-7 md:size-9",
                      i % 2 ? "-bottom-3 -left-3 -rotate-12 text-gold" : "-right-3 -bottom-3 rotate-12 text-primary",
                    )}
                  />
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="aspect-4/5 w-full bg-muted object-cover"
                  />
                  <figcaption className="text-center font-hand text-lg leading-tight md:text-2xl">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 flex flex-col items-center gap-5 text-center">
          <p className="font-hand text-3xl text-primary">{s.more.eyebrow}</p>
          <p className="max-w-xl text-xl leading-relaxed text-balance italic">{s.more.text}</p>
          <a
            href={s.more.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-lg font-medium text-primary-foreground shadow-paper transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden active:scale-95"
          >
            <FolderHeart className="size-5" aria-hidden />
            {s.more.button}
          </a>
          <p className="text-sm text-muted-foreground">{s.more.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
