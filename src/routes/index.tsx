import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/story/Hero";
import { JourneyProvider } from "@/components/story/journey-context";
import { Mela } from "@/components/story/Mela";
import { MusicToggle } from "@/components/story/MusicToggle";
import { Scene } from "@/components/story/Scene";
import { Scrapbook } from "@/components/story/Scrapbook";
import { TrainRide } from "@/components/story/TrainRide";
import { Conversation, Wish } from "@/components/story/Wish";
import { story } from "@/lib/story-content";

const title = "A Little Journey to Banaras — Happy New Year 2027";
const description =
  "An illustrated New Year journey from Prayagraj to Banaras: a train ride, a village mela, the ghats and a wish by the Ganga.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <JourneyProvider>
      <main>
        <Hero />
        <TrainRide />
        <Mela />
        <Scrapbook />
        <Scene {...story.banaras} particles="petal" />
        <Scene {...story.ghats} />
        <Scene {...story.aarti} tone="dark" align="center" particles="spark" />
        <Scene {...story.sunset} tone="dark" />
        <Conversation />
        <Wish />
      </main>
      <MusicToggle />
    </JourneyProvider>
  );
}
