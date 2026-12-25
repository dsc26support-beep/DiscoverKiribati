/**
 * Site-wide configuration.
 *
 * This is the single place to update before launch. Every value marked
 * "PLACEHOLDER" is fake/unset and must be replaced with real information —
 * see ADMIN_GUIDE.md and README.md "Known limitations / placeholders" for
 * the full list and instructions.
 */

export const siteConfig = {
  name: "Discover Kiribati",
  shortName: "Discover Kiribati",
  tagline:
    "An independent guide to the islands, people and businesses of Kiribati",
  operatedBy: "MainKT Enterprise",

  // PLACEHOLDER — the real production domain is not yet known. Set the
  // NEXT_PUBLIC_SITE_URL environment variable in the Cloudflare Pages
  // production environment (preferred), or edit the fallback below. Used for
  // canonical URLs, Open Graph tags, and the sitemap.
  productionDomain:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://discoverkiribati.example",

  mwaketeUrl: "https://mwakete.com/",

  // Contact details. Never invent a real address, phone number or email: only
  // use details the business owner has supplied.
  contact: {
    // Official email, supplied by the owner (MainKT Enterprise).
    email: "admin@mwakete.com",
    emailIsPlaceholder: false,
    // PLACEHOLDER — optional. Leave null if there is no public phone line.
    phone: null as string | null,
    location: "Betio, Tarawa, Kiribati",
  },

  // Business submissions are received by email (mailto link) until a tested
  // backend/form provider is connected. See app/submit-business/page.tsx.
  // The owner supplied one official address for the whole site.
  submissionEmail: "admin@mwakete.com",
  submissionEmailIsPlaceholder: false,

  // The Home page hero film is made from three photographs of real people
  // supplied by the owner. On 2026-12-25 the owner confirmed they have
  // permission to use them, so `cleared` is true. No credit line was given;
  // if a photographer or licence requires one, put it in `credit` and it is
  // shown under the film. Set `cleared` back to false to show the "credits to
  // be confirmed" notice and block launch again.
  heroFootage: {
    cleared: true,
    credit: null as string | null,
  },

  social: {
    // PLACEHOLDER — add real social links when accounts exist.
    facebook: null as string | null,
    instagram: null as string | null,
  },

  legal: {
    lastReviewed: "2026-10-19",
  },
} as const;

/**
 * Development-only notices ("photography needed", "verify before
 * publishing", setup banners) are hidden when NEXT_PUBLIC_LAUNCH_MODE is
 * "production". `scripts/check-launch.ts` fails the build if placeholders
 * remain while LAUNCH_CHECK=1.
 */
export const showDevNotices =
  process.env.NEXT_PUBLIC_LAUNCH_MODE !== "production";

/**
 * Builds a full URL on the production domain. The site is exported with
 * `trailingSlash: true`, so page URLs end in "/" (a URL without it is only a
 * redirect). File URLs such as "/sitemap.xml" are left as they are.
 */
export function absoluteUrl(path: string): string {
  const base = siteConfig.productionDomain.replace(/\/$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  const isFile = /\.[A-Za-z0-9]+$/.test(clean);
  const canonical = isFile || clean.endsWith("/") ? clean : `${clean}/`;
  return `${base}${canonical}`;
}
