import { describe, expect, it } from "vitest";
import {
  activeChapter,
  chapterCores,
  chapterOpacity,
  scrollProgress,
} from "@/lib/scrollHero";

describe("chapterOpacity", () => {
  it("shows the first chapter at the very start and the last at the end", () => {
    expect(chapterOpacity(0, 0)).toBe(1);
    expect(chapterOpacity(1, chapterCores.length - 1)).toBe(1);
  });

  it("hides a chapter that is far from the current progress", () => {
    expect(chapterOpacity(0, 3)).toBe(0);
    expect(chapterOpacity(1, 0)).toBe(0);
  });

  it("cross-fades neighbouring chapters so the text never vanishes", () => {
    for (let p = 0; p <= 1; p += 0.01) {
      const total = chapterCores
        .map((_, i) => chapterOpacity(p, i))
        .reduce((a, b) => a + b, 0);
      expect(total).toBeGreaterThan(0.45);
    }
  });

  it("returns 0 for an unknown chapter", () => {
    expect(chapterOpacity(0.5, 99)).toBe(0);
  });
});

describe("activeChapter", () => {
  it("follows progress through the four chapters", () => {
    expect(activeChapter(0)).toBe(0);
    expect(activeChapter(0.37)).toBe(1);
    expect(activeChapter(0.62)).toBe(2);
    expect(activeChapter(0.95)).toBe(3);
  });
});

describe("scrollProgress", () => {
  // A 3000px tall section with a 700px frame pinned 64px from the top.
  const args = [3000, 700, 64] as const;

  it("is 0 before the frame pins and while it just pinned", () => {
    expect(scrollProgress(500, ...args)).toBe(0);
    expect(scrollProgress(64, ...args)).toBe(0);
  });

  it("is 1 once the end of the section reaches the frame", () => {
    expect(scrollProgress(64 - 2300, ...args)).toBe(1);
    expect(scrollProgress(-5000, ...args)).toBe(1);
  });

  it("is halfway halfway through", () => {
    expect(scrollProgress(64 - 1150, ...args)).toBeCloseTo(0.5, 5);
  });

  it("is 0 when the section is not taller than the frame", () => {
    expect(scrollProgress(0, 600, 700, 64)).toBe(0);
  });
});
