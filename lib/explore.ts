import { categoryLabels } from "@/lib/labels";
import type { Business, BusinessCategory } from "@/lib/types";

export interface ExploreFilters {
  query: string;
  category: BusinessCategory | "all";
  island: string;
}

export const defaultFilters: ExploreFilters = {
  query: "",
  category: "all",
  island: "all",
};

const categories = Object.keys(categoryLabels) as BusinessCategory[];

function isCategory(value: string | null): value is BusinessCategory {
  return value !== null && (categories as string[]).includes(value);
}

/**
 * Reads filters from URL search params. Anything unrecognised falls back to
 * "no filter", so a hand-edited or stale link never breaks the page.
 */
export function parseFilters(
  params: { get(name: string): string | null },
  knownIslands: readonly string[],
): ExploreFilters {
  const category = params.get("category");
  const island = params.get("island");
  return {
    query: (params.get("q") ?? "").slice(0, 100),
    category: isCategory(category) ? category : "all",
    island: island !== null && knownIslands.includes(island) ? island : "all",
  };
}

/** Builds the query string ("" when no filter is active, otherwise "?q=..."). */
export function buildQueryString(filters: ExploreFilters): string {
  const params = new URLSearchParams();
  const q = filters.query.trim();
  if (q) params.set("q", q);
  if (filters.category !== "all") params.set("category", filters.category);
  if (filters.island !== "all") params.set("island", filters.island);
  const s = params.toString();
  return s ? `?${s}` : "";
}

export function filterBusinesses(
  businesses: Business[],
  filters: ExploreFilters,
): Business[] {
  const q = filters.query.trim().toLowerCase();
  return businesses.filter((b) => {
    const matchesQuery =
      q.length === 0 ||
      b.name.toLowerCase().includes(q) ||
      b.shortDescription.toLowerCase().includes(q) ||
      b.island.toLowerCase().includes(q) ||
      categoryLabels[b.category].toLowerCase().includes(q);
    const matchesCategory =
      filters.category === "all" || b.category === filters.category;
    const matchesIsland =
      filters.island === "all" || b.island === filters.island;
    return matchesQuery && matchesCategory && matchesIsland;
  });
}

export function hasActiveFilters(filters: ExploreFilters): boolean {
  return (
    filters.query.length > 0 ||
    filters.category !== "all" ||
    filters.island !== "all"
  );
}
