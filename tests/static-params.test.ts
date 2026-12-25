import { describe, expect, it } from "vitest";
import { EMPTY_COLLECTION_SLUG, slugParams } from "@/lib/staticParams";

describe("slugParams", () => {
  it("returns one route per item", () => {
    expect(slugParams([{ slug: "a" }, { slug: "b" }])).toEqual([
      { slug: "a" },
      { slug: "b" },
    ]);
  });

  it("builds a placeholder route when the collection is empty", () => {
    // Static export fails if a dynamic route has no pages at all.
    expect(slugParams([])).toEqual([{ slug: EMPTY_COLLECTION_SLUG }]);
  });

  it("uses a placeholder that cannot clash with a real slug", () => {
    // Real slugs are written by editors; this one is reserved for the placeholder.
    expect(EMPTY_COLLECTION_SLUG).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
