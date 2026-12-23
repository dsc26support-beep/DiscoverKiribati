import { expect, test } from "@playwright/test";

// These guard the launch-safety promises: demo content must never be
// indexed, and the metadata search/social tools rely on must be present.

test.describe("search and sharing metadata", () => {
  test("the home page has site structured data", async ({ page }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const types = blocks.flatMap((b) =>
      [JSON.parse(b)].flat().map((d) => d["@type"]),
    );
    expect(types).toEqual(expect.arrayContaining(["WebSite", "Organization"]));
  });

  test("the home page has share-image tags", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator('meta[property="og:image"]').first(),
    ).toHaveAttribute("content", /opengraph-image/);
    await expect(
      page.locator('meta[name="twitter:image"]').first(),
    ).toHaveAttribute("content", /twitter-image/);
  });

  test("a demo business page is noindex and has no business structured data", async ({
    page,
  }) => {
    await page.goto("/businesses/tabon-te-keekee-guesthouse/");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(blocks.join("")).not.toContain("LocalBusiness");
  });

  test("the sitemap lists no demo business", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.ok()).toBe(true);
    expect(await res.text()).not.toContain("/businesses/");
  });
});
