import { describe, expect, it } from "vitest";
import { readCollection } from "@/lib/content";
import { businesses } from "@/data/businesses";
import { articles } from "@/data/articles";

// The Content Manager labels drafts "not public". These make sure the site
// agrees: a draft business or an unpublished article must never reach a page.
type Raw = { id: string; slug: string; order: number };

describe("draft and unpublished content stays private", () => {
  it("never exposes a draft business", () => {
    const all = readCollection<Raw & { listingStatus: string }>("businesses");
    const drafts = all.filter((b) => b.listingStatus === "draft");
    expect(drafts.length).toBeGreaterThan(0); // the researched drafts
    const visible = new Set(businesses.map((b) => b.slug));
    for (const draft of drafts) expect(visible.has(draft.slug)).toBe(false);
  });

  it("still shows every non-draft business (demo and published)", () => {
    const all = readCollection<Raw & { listingStatus: string }>("businesses");
    const expected = all.filter((b) => b.listingStatus !== "draft").length;
    expect(businesses).toHaveLength(expected);
  });

  it("never exposes an unpublished article", () => {
    const all = readCollection<Raw & { publishedStatus: string }>("articles");
    const unpublished = all.filter((a) => a.publishedStatus === "unpublished");
    expect(unpublished.length).toBeGreaterThan(0); // the researched articles
    const visible = new Set(articles.map((a) => a.slug));
    for (const article of unpublished) {
      expect(visible.has(article.slug)).toBe(false);
    }
  });

  it("still shows every non-unpublished article (sample and published)", () => {
    const all = readCollection<Raw & { publishedStatus: string }>("articles");
    const expected = all.filter((a) => a.publishedStatus !== "unpublished");
    expect(articles).toHaveLength(expected.length);
  });
});
