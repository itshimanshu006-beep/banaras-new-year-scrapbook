import { Music, VolumeX } from "lucide-react";

import { useJourney } from "./journey-context";

export function MusicToggle() {
  const { musicOn, toggleMusic } = useJourney();
  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={musicOn}
      aria-label={musicOn ? "Mute music" : "Play music"}
      className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-gold/40 bg-card/85 px-4 py-2.5 text-foreground shadow-lg backdrop-blur-md transition hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden md:right-6 md:bottom-6"
    >
      {musicOn ? (
        <Music className="size-4 text-primary" aria-hidden />
      ) : (
        <VolumeX className="size-4 text-muted-foreground" aria-hidden />
      )}
      <span className="font-hand text-lg leading-none">{musicOn ? "music on" : "music off"}</span>
      {musicOn && (
        <span className="flex h-3 items-end gap-0.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-full w-0.5 rounded-full bg-primary animate-bar-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </span>
      )}
    </button>
  );
}
