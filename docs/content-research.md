# Content research notes (December 2026)

How the destination, experience, business and journal content was researched,
what each piece rests on, and what still has to be checked by a person before
it is published. Nothing here has been confirmed with a business, a local
expert or an official body.

## How it was researched

Web search plus reading reference pages (Wikipedia, GOV.UK travel advice, the
New Zealand SafeTravel page, UNESCO's World Heritage page). The Kiribati
Tourism Authority's own website (`visitkiribati.travel`) could not be used:
when checked on 25 December 2026 it redirected to an unrelated Spanish
website, so nothing from it is relied on. No business phone number, email,
price or opening hour was copied from anywhere.

## What is public and what is hidden

| Content | Status | Public? |
| --- | --- | --- |
| 6 destinations (South Tarawa, North Tarawa, Abaiang, Butaritari, Kiritimati, Phoenix Islands) | live | yes |
| 5 experiences | live (not sample) | yes |
| 8 businesses (3 Kiritimati lodges, 5 Tarawa places to stay) | `draft` | **no** |
| 5 businesses from Mwakete (see below) | `draft` | **no** |
| 5 journal articles | `unpublished` | **no** |

Drafts and unpublished articles are hidden by the data layer
(`data/businesses.ts`, `data/articles.ts`), so they have no page and appear in
no list. Publish them in the Content Manager when they have been checked.

## Sources by item

- **Destinations:** Wikipedia (Kiribati, South Tarawa, North Tarawa, Abaiang,
  Butaritari, Kiritimati, Tourism in Kiribati); Wikivoyage (Butaritari);
  UNESCO World Heritage page for the Phoenix Islands Protected Area (inscribed
  2010; about 408,250 km²; criteria vii and ix; a UNESCO news item expresses
  concern over the lifting of no-take fishing zones); UK government travel
  advice (safety, health, money).
- **Experiences:** Wikipedia (Kiritimati, Tourism in Kiribati, Battle of
  Tarawa); Wikivoyage (Butaritari); search results from Pacific Wrecks, the
  Australian War Memorial and a Kiribati tourism page for the Betio relics;
  fishing outfitter pages (Orvis, Trident, Aardvark McLeod, Yellow Dog,
  Fly Water Travel) for Kiritimati fly fishing.
- **Businesses:** the three Kiritimati lodges appear on several outfitter pages;
  Fema Lodge appears on Expedia and Hotels.com; the other four (Betio Lodge,
  Mary's Motel, Tarawa Boutique Hotel, Dreamers Guest House) come from a
  single community travel guide with 2019-era prices. All are `unverified`.
- **Mwakete businesses (5 drafts):** read on 25 December 2026 from Mwakete's own
  public store list, the same read-only data its website shows every visitor
  (store name, island, village, Mwakete's badge, and product names). Nei
  Recharge (Abaiang), Betio General Store, Tenana Car Rentals, Burabonita
  (South Tarawa) and Tekataake Restaurant (Abaiang) are listed, each linking to
  its Mwakete store page. Left out on purpose: Tiritobwa Store (no island and no
  products) and "Takoronga Police" (not a tourism business). **Phone and WhatsApp
  numbers were not copied**: sellers agreed to show them on Mwakete, not on this
  site. Mwakete's own "verified" and "recommended" badges are Mwakete's checks,
  so they are described as that and do not make the listing verified here.
  Status is `details-pending-confirmation`.
- **Articles:** UK government foreign travel advice for Kiribati (updated
  2 December 2026); New Zealand SafeTravel (updated 28 July 2025); the
  Wikipedia articles above. Each article ends with its own source list.

## Check before publishing

1. **Every business:** confirm it exists, is open and wants to be listed;
   obtain contact details and prices from the owner; change verification status
   from `unverified`; set a review date.
2. **Entry rules, flights and ferries:** these change. Confirm with the airline,
   the Kiribati immigration office and current government advice.
3. **Cultural content** (the respectful-travel article in particular): have an
   I-Kiribati contributor review it. Remove or soften anything they advise.
4. **Wartime figures and dates** (Betio article): check against a specialist
   history. The Betio reference article could not be downloaded in full, so
   its details come from the Battle of Tarawa article and search summaries.
5. **Phoenix Islands:** confirm current protection status and whether any
   visitor access exists.
6. **Photos:** none of this content has images. Every photo needs a credit,
   licence and alt text (the build enforces this).
