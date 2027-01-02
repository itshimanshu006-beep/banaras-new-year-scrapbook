import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { AmbientMusic } from "@/lib/ambient-music";

type Journey = { musicOn: boolean; toggleMusic: () => void; startMusic: () => void; run: number; replay: () => void };

const JourneyContext = createContext<Journey | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const music = useRef<AmbientMusic | null>(null);
  const [musicOn, setMusicOn] = useState(false);

  const startMusic = useCallback(() => {
    music.current ??= new AmbientMusic();
    music.current.start();
    setMusicOn(true);
  }, []);

  const toggleMusic = useCallback(() => {
    if (musicOn) {
      music.current?.stop();
      setMusicOn(false);
    } else {
      startMusic();
    }
  }, [musicOn, startMusic]);

  // Each replay starts a new run of the story from the top; the music keeps playing.
  const [run, setRun] = useState(0);
  const replay = useCallback(() => {
    setRun((n) => n + 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => () => music.current?.stop(), []);

  const value = useMemo(() => ({ musicOn, toggleMusic, startMusic, run, replay }), [musicOn, toggleMusic, startMusic, run, replay]);
  return <JourneyContext.Provider value={value}>{children}</JourneyContext.Provider>;
}

export function useJourney() {
  const journey = useContext(JourneyContext);
  if (!journey) throw new Error("useJourney must be used inside JourneyProvider");
  return journey;
}
