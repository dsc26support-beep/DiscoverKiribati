import { absoluteUrl, siteConfig } from "@/lib/config";
import { safeExternalUrl } from "@/lib/url";
import type { Article, Business } from "@/lib/types";

type JsonLd = Record<string, unknown>;

/**
 * Structured data (schema.org) builders.
 *
 * Rules: only emit facts we actually hold. No invented ratings, prices,
 * opening hours or dates, and never the placeholder contact email. Demo,
 * sample and unpublished records get no structured data at all.
 */

export function siteSchemas(): JsonLd[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: absoluteUrl("/"),
      description: siteConfig.tagline,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
  ];
}

export function businessSchema(business: Business): JsonLd | null {
  if (business.listingStatus !== "published") return null;

  const website = safeExternalUrl(business.website);
  const sameAs = [
    ...(website ? [website] : []),
    ...business.socialLinks
      .map((l) => safeExternalUrl(l.url))
      .filter((u): u is string => !!u),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.shortDescription,
    url: absoluteUrl(`/businesses/${business.slug}`),
    address: {
      "@type": "PostalAddress",
      ...(business.location ? { streetAddress: business.location } : {}),
      addressLocality: business.island,
      addressCountry: "KI",
    },
    ...(business.email ? { email: business.email } : {}),
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function articleSchema(article: Article): JsonLd | null {
  if (article.publishedStatus !== "published") return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    url: absoluteUrl(`/journal/${article.slug}`),
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: absoluteUrl("/"),
    },
  };
}

/**
 * Serialises for a <script type="application/ld+json"> tag. Escapes "<" so
 * editor-supplied text such as "</script>" can never close the tag early.
 */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
