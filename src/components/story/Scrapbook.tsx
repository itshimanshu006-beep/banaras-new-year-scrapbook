import { FolderHeart, ImagePlus } from "lucide-react";
import { useState } from "react";

import { story } from "@/lib/story-content";

import { Reveal } from "./Reveal";

const TILTS = [-3, 2, -1.5, 3];

export function Scrapbook() {
  const s = story.scrapbook;
  const [photos, setPhotos] = useState<Record<number, string>>({});

  return (
    <section className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <Reveal className="text-center">
          <p className="font-hand text-2xl text-primary">{s.eyebrow}</p>
          <h2 className="mt-2 text-4xl font-medium text-balance md:text-6xl">{s.title}</h2>
          <p className="mt-3 text-xl text-muted-foreground italic">{s.subtitle}</p>
        </Reveal>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
          {s.slots.map((slot, i) => {
            const photo = photos[i];
            return (
              <li key={slot.label}>
                <Reveal delay={(i % 3) * 100}>
                  <div
                    className="relative flex flex-col gap-3 bg-card p-3 pb-4 shadow-paper transition-transform duration-300 hover:z-10 hover:scale-105 hover:rotate-0 md:p-4 md:pb-6"
                    style={{ rotate: `${TILTS[i % TILTS.length] ?? 0}deg` }}
                  >
                    <span
                      className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-gold/40"
                      aria-hidden
                    />
                    {photo ? (
                      <img src={photo} alt={`${slot.label} photo`} className="aspect-square w-full object-cover" />
                    ) : (
                      <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-primary/40 bg-muted p-3 text-center transition hover:bg-background focus-within:ring-2 focus-within:ring-ring">
                        <ImagePlus className="size-8 text-primary" aria-hidden />
                        <span className="text-base font-semibold">{slot.label}</span>
                        <span className="text-xs text-muted-foreground">Tap to add a photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(event) => {
                            const file = event.target.files?.[0];
                            if (file?.type.startsWith("image/")) {
                              setPhotos((prev) => ({ ...prev, [i]: URL.createObjectURL(file) }));
                            }
                          }}
                        />
                      </label>
                    )}
                    <p className="text-center font-hand text-xl leading-tight md:text-2xl">{slot.caption}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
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
