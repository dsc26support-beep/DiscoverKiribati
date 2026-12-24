import { describe, expect, it } from "vitest";
import { absoluteUrl, siteConfig } from "@/lib/config";

const base = siteConfig.productionDomain.replace(/\/$/, "");

describe("absoluteUrl", () => {
  it("ends page URLs with a slash, matching trailingSlash: true", () => {
    expect(absoluteUrl("/explore")).toBe(`${base}/explore/`);
    expect(absoluteUrl("/destinations/south-tarawa")).toBe(
      `${base}/destinations/south-tarawa/`,
    );
  });

  it("keeps a slash that is already there and the home page as one slash", () => {
    expect(absoluteUrl("/explore/")).toBe(`${base}/explore/`);
    expect(absoluteUrl("/")).toBe(`${base}/`);
  });

  it("accepts a path without a leading slash", () => {
    expect(absoluteUrl("about")).toBe(`${base}/about/`);
  });

  it("leaves file URLs without a trailing slash", () => {
    expect(absoluteUrl("/sitemap.xml")).toBe(`${base}/sitemap.xml`);
    expect(absoluteUrl("/opengraph-image.png")).toBe(
      `${base}/opengraph-image.png`,
    );
  });
});
