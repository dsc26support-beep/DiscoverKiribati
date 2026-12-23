import { describe, expect, it } from "vitest";
import {
  buildQueryString,
  defaultFilters,
  filterBusinesses,
  hasActiveFilters,
  parseFilters,
} from "@/lib/explore";
import type { Business } from "@/lib/types";

const islands = ["Abaiang", "South Tarawa"];

function params(query: string) {
  return new URLSearchParams(query);
}

function biz(overrides: Partial<Business>): Business {
  return {
    id: "b",
    slug: "b",
    order: 1,
    name: "Example",
    category: "accommodation",
    destination: "south-tarawa",
    island: "South Tarawa",
    location: null,
    shortDescription: "A place",
    description: "",
    image: null,
    gallery: [],
    website: null,
    email: null,
    phone: null,
    socialLinks: [],
    mwaketeSeller: false,
    featured: false,
    sponsored: false,
    verificationStatus: "information-supplied-by-business",
    listingStatus: "published",
    affiliateUrl: null,
    affiliateDisclosure: null,
    lastReviewed: null,
    ...overrides,
  };
}

describe("parseFilters", () => {
  it("reads query, category and island", () => {
    expect(
      parseFilters(
        params("q=canoe&category=transport&island=Abaiang"),
        islands,
      ),
    ).toEqual({
      query: "canoe",
      category: "transport",
      island: "Abaiang",
    });
  });

  it("ignores unknown categories and islands", () => {
    const f = parseFilters(params("category=nope&island=Atlantis"), islands);
    expect(f.category).toBe("all");
    expect(f.island).toBe("all");
  });

  it("caps very long queries", () => {
    expect(
      parseFilters(params(`q=${"a".repeat(500)}`), islands).query,
    ).toHaveLength(100);
  });

  it("defaults to no filters", () => {
    expect(parseFilters(params(""), islands)).toEqual(defaultFilters);
  });
});

describe("buildQueryString", () => {
  it("is empty when nothing is filtered", () => {
    expect(buildQueryString(defaultFilters)).toBe("");
  });

  it("round-trips through parseFilters", () => {
    const filters = {
      query: "reef & lagoon",
      category: "food-dining" as const,
      island: "Abaiang",
    };
    const qs = buildQueryString(filters);
    expect(parseFilters(params(qs.slice(1)), islands)).toEqual(filters);
  });

  it("drops blank queries", () => {
    expect(buildQueryString({ ...defaultFilters, query: "   " })).toBe("");
  });
});

describe("filterBusinesses", () => {
  const list = [
    biz({
      id: "1",
      name: "Lagoon Guesthouse",
      category: "accommodation",
      island: "South Tarawa",
    }),
    biz({
      id: "2",
      name: "Reef Tours",
      category: "tours-activities",
      island: "Abaiang",
    }),
  ];

  it("matches by name, case-insensitively", () => {
    expect(
      filterBusinesses(list, { ...defaultFilters, query: "REEF" }).map(
        (b) => b.id,
      ),
    ).toEqual(["2"]);
  });

  it("filters by category and island together", () => {
    const out = filterBusinesses(list, {
      query: "",
      category: "accommodation",
      island: "Abaiang",
    });
    expect(out).toEqual([]);
  });

  it("returns everything with no filters", () => {
    expect(filterBusinesses(list, defaultFilters)).toHaveLength(2);
  });
});

describe("hasActiveFilters", () => {
  it("is false for defaults and true otherwise", () => {
    expect(hasActiveFilters(defaultFilters)).toBe(false);
    expect(hasActiveFilters({ ...defaultFilters, island: "Abaiang" })).toBe(
      true,
    );
  });
});
