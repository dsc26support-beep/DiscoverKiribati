import type { Business } from "@/lib/types";
import { readCollection } from "@/lib/content";
import { destinations } from "@/data/destinations";

const islandName = (slug: string) =>
  destinations.find((d) => d.slug === slug)?.name ?? slug;

/**
 * Business listings live in content/businesses/*.json (one file per
 * business). `island` is derived from `destination`. See ADMIN_GUIDE.md.
 *
 * Drafts are "not public" (the Content Manager says so), so they are dropped
 * here, once, and so never reach any page, filter, link or route. Demo
 * listings stay visible because they carry a visible "demonstration" label.
 */
export const businesses: Business[] = readCollection<Omit<Business, "island">>(
  "businesses",
)
  .filter((b) => b.listingStatus !== "draft")
  .map((b) => ({ ...b, island: islandName(b.destination) }));

export function getBusinessBySlug(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}

export function getFeaturedBusinesses(): Business[] {
  return businesses.filter((b) => b.featured);
}

export function getBusinessesByCategory(category: string): Business[] {
  return businesses.filter((b) => b.category === category);
}
