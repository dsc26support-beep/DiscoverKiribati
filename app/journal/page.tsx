import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import EmptyState from "@/components/EmptyState";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Destination guides, culture, food and travel planning stories from Kiribati.",
};

export default function JournalPage() {
  // The warning about sample content only applies while samples are shown.
  const showsSamples = articles.some((a) => a.publishedStatus === "sample");
  return (
    <>
      <Breadcrumbs items={[{ label: "Journal" }]} />
      <div className="container-wide py-10 sm:py-14">
        <h1 className="font-display text-3xl text-ocean sm:text-4xl">
          Journal
        </h1>
        <p className="mt-3 max-w-2xl text-charcoal/80">
          Stories, guides and practical notes about travelling in Kiribati.
          {showsSamples &&
            " Articles marked as samples are for development and should not be read as finished, fact-checked journalism yet."}
        </p>
        {articles.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState
              title="Our first articles are on the way"
              description="We are writing and checking our first guides. In the meantime, you can explore the islands and the experiences they offer."
              action={
                <Link
                  href="/destinations"
                  className="font-semibold text-lagoon no-underline hover:text-ocean"
                >
                  Explore the islands →
                </Link>
              }
            />
          </div>
        )}
      </div>
    </>
  );
}
