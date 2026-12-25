import type { Article } from "@/lib/types";
import { readCollection } from "@/lib/content";

/**
 * Journal articles live in content/articles/*.json. Unpublished articles are
 * not public, so they are dropped here and never reach a page or a route.
 * Sample articles stay visible because they carry a visible "sample" label.
 */
export const articles = readCollection<Article>("articles").filter(
  (a) => a.publishedStatus !== "unpublished",
);

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
