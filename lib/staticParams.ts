/**
 * Static route parameters for a collection page such as /journal/[slug].
 *
 * The site is exported as static files (`output: "export"`), and Next.js
 * refuses to build a dynamic route that has no pages at all. A collection can
 * legitimately have no public items: for example every article is still
 * unpublished. In that case we build a single placeholder page; the page
 * looks the slug up, finds nothing and shows the normal "not found" screen.
 */
export const EMPTY_COLLECTION_SLUG = "no-public-items";

export function slugParams(items: ReadonlyArray<{ slug: string }>) {
  return items.length > 0
    ? items.map((item) => ({ slug: item.slug }))
    : [{ slug: EMPTY_COLLECTION_SLUG }];
}
