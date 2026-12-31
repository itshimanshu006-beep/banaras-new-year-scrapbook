import { ArrowDown, TrainFront } from "lucide-react";
import { useState } from "react";

import { story, ticket } from "@/lib/story-content";
import { cn } from "@/lib/utils";

import { useJourney } from "./journey-context";
import { Particles } from "./Particles";

function Field({ label, children, hand }: { label: string; children: string; hand?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">{label}</p>
      <p className={cn("truncate leading-tight", hand ? "font-hand text-2xl text-primary" : "text-lg font-medium")}>
        {children}
      </p>
    </div>
  );
}

function Ticket({ punched }: { punched: boolean }) {
  return (
    <div
      role="group"
      aria-label={`Ticket from ${ticket.from} to ${ticket.to} for ${ticket.passenger}`}
      className={cn(
        "relative w-full max-w-md overflow-hidden rounded-xl border border-gold/50 bg-card text-card-foreground shadow-paper transition-transform duration-700 animate-pop-in",
        punched ? "rotate-2" : "-rotate-2",
      )}
      style={{ animationDelay: "0.5s" }}
    >
      <div className="flex items-center justify-between gap-3 bg-ganga px-5 py-2.5 text-primary-foreground">
        <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.25em] uppercase">
          <TrainFront className="size-4" aria-hidden />
          {ticket.train}
        </span>
        <span className="font-hand text-lg leading-none">No. {ticket.year}</span>
      </div>
      <div className="paper-grain flex">
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-x-3 gap-y-3 p-4 sm:gap-x-4 sm:p-5">
          <div className="min-w-0">
            <p className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">From</p>
            <p className="text-base font-semibold tracking-wide uppercase sm:text-xl">{ticket.from}</p>
            <p className="text-xs text-muted-foreground">{ticket.fromCode}</p>
          </div>
          <div className="min-w-0 text-right">
            <p className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">To</p>
            <p className="text-base font-semibold tracking-wide uppercase sm:text-xl">{ticket.to}</p>
            <p className="text-xs text-muted-foreground">{ticket.toCode}</p>
          </div>
          <Field label="Passenger" hand>
            {ticket.passenger}
          </Field>
          <Field label="Year">{ticket.year}</Field>
          <div className="col-span-2">
            <p className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">Journey</p>
            <p className="text-lg italic">{ticket.journey}</p>
          </div>
        </div>
        <div className="flex w-20 shrink-0 flex-col justify-center gap-3 border-l-2 border-dashed border-gold/50 p-4">
          <Field label="Coach">{ticket.coach}</Field>
          <Field label="Seat">{ticket.seat}</Field>
        </div>
      </div>
      {punched && (
        <span
          className="absolute top-1/2 right-24 size-4 -translate-y-1/2 rounded-full bg-foreground/70"
          aria-hidden
        />
      )}
    </div>
  );
}

export function Hero() {
  const { startMusic } = useJourney();
  const [punched, setPunched] = useState(false);
  const s = story.station;

  const begin = () => {
    setPunched(true);
    startMusic();
    document.getElementById("train")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-svh items-center overflow-hidden">
      <img
        src={s.image}
        alt={s.alt}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-[70%_center] animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/75 to-transparent md:via-background/45" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />
      <Particles kind="petal" count={8} />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-5 py-20 md:px-10">
        <p className="font-hand text-xl text-primary animate-pop-in sm:text-2xl">{s.eyebrow}</p>
        <h1
          className="max-w-xl text-5xl leading-[1.05] font-medium text-balance animate-pop-in md:text-7xl"
          style={{ animationDelay: "0.15s" }}
        >
          {s.title}
        </h1>
        <p className="max-w-md text-xl animate-pop-in md:text-2xl" style={{ animationDelay: "0.3s" }}>
          {s.greeting} <em>{s.question}</em>
        </p>
        <Ticket punched={punched} />
        <button
          type="button"
          onClick={begin}
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-lg font-medium text-primary-foreground shadow-paper transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          {s.button}
          <ArrowDown className="size-4" aria-hidden />
        </button>
        <p className="text-sm text-muted-foreground italic">{s.tip}</p>
      </div>
    </section>
  );
}
