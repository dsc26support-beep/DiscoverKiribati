import { describe, expect, it } from "vitest";
import {
  articleSchema,
  businessSchema,
  serializeJsonLd,
  siteSchemas,
} from "@/lib/jsonld";
import { siteConfig } from "@/lib/config";
import type { Article, Business } from "@/lib/types";

const business: Business = {
  id: "b1",
  slug: "example",
  order: 1,
  name: "Example Guesthouse",
  category: "accommodation",
  destination: "south-tarawa",
  island: "South Tarawa",
  location: "Betio",
  shortDescription: "A small guesthouse.",
  description: "",
  image: null,
  gallery: [],
  website: "https://example.org",
  email: "stay@example.org",
  phone: null,
  socialLinks: [{ label: "Bad", url: "javascript:alert(1)" }],
  mwaketeSeller: false,
  featured: false,
  sponsored: false,
  verificationStatus: "information-supplied-by-business",
  listingStatus: "published",
  affiliateUrl: null,
  affiliateDisclosure: null,
  lastReviewed: "2026-01-01",
};

const article: Article = {
  id: "a1",
  slug: "hello",
  order: 1,
  title: "Hello",
  category: "travel-planning",
  summary: "A summary.",
  body: [],
  publishedStatus: "published",
  image: null,
};

describe("siteSchemas", () => {
  it("does not put the site contact email in structured data", () => {
    expect(JSON.stringify(siteSchemas())).not.toContain(
      siteConfig.contact.email,
    );
  });
});

describe("businessSchema", () => {
  it("describes a published business using only supplied facts", () => {
    const s = businessSchema(business);
    expect(s).toMatchObject({
      "@type": "LocalBusiness",
      name: "Example Guesthouse",
      email: "stay@example.org",
      sameAs: ["https://example.org/"],
    });
    expect(s).not.toHaveProperty("telephone");
    expect(s).not.toHaveProperty("aggregateRating");
  });

  it("drops unsafe social links", () => {
    expect(JSON.stringify(businessSchema(business))).not.toContain(
      "javascript:",
    );
  });

  it("returns null for demo and draft listings", () => {
    expect(businessSchema({ ...business, listingStatus: "demo" })).toBeNull();
    expect(businessSchema({ ...business, listingStatus: "draft" })).toBeNull();
  });
});

describe("articleSchema", () => {
  it("only describes published articles and invents no dates", () => {
    expect(articleSchema(article)).toMatchObject({
      "@type": "Article",
      headline: "Hello",
    });
    expect(articleSchema(article)).not.toHaveProperty("datePublished");
    expect(articleSchema({ ...article, publishedStatus: "sample" })).toBeNull();
  });
});

describe("serializeJsonLd", () => {
  it("cannot be broken out of a script tag", () => {
    const out = serializeJsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).name).toBe("</script><script>alert(1)</script>");
  });
});
