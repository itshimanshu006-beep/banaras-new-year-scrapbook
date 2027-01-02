import { describe, expect, it } from "vitest";

import { story } from "@/lib/story-content";

describe("Scrapbook", () => {
  it("keeps between four and six photo frames, each with a picture and a caption", () => {
    const { photos } = story.scrapbook;

    expect(photos.length).toBeGreaterThanOrEqual(4);
    expect(photos.length).toBeLessThanOrEqual(6);
    for (const photo of photos) {
      expect(photo.src).not.toBe("");
      expect(photo.caption.trim()).not.toBe("");
    }
  });
});
