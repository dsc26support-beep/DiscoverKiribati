import { expect, test } from "@playwright/test";

// The Content Manager labels drafts "not public". These check that the built
// site agrees: a draft listing or unpublished article has no page of its own
// and appears in no list or search.

test.describe("drafts and unpublished content are not public", () => {
  test("a draft business has no page", async ({ page }) => {
    const response = await page.goto("/businesses/fema-lodge/");
    expect(response?.status()).toBe(404);
  });

  test("a draft business is not in the directory", async ({ page }) => {
    await page.goto("/explore/");
    await expect(page.getByText("Fema Lodge")).toHaveCount(0);
    await expect(page.getByText("Christmas Island Lodge")).toHaveCount(0);
  });

  test("an unpublished article has no page and is not listed", async ({
    page,
  }) => {
    const missing = await page.goto(
      "/journal/respectful-travel-in-kiribati/",
    );
    expect(missing?.status()).toBe(404);
    await page.goto("/journal/");
    await expect(
      page.getByText("Respectful travel: customs and etiquette in Kiribati"),
    ).toHaveCount(0);
  });

  test("the placeholder page for an empty collection stays out of search", async ({
    page,
  }) => {
    await page.goto("/journal/no-public-items/");
    // The not-found screen carries its own robots tag as well as ours, so
    // check them all: at least one says noindex and none allows indexing.
    const rules = await page
      .locator('meta[name="robots"]')
      .evaluateAll((tags) =>
        tags.map((tag) => tag.getAttribute("content") ?? ""),
      );
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.some((rule) => /noindex/.test(rule))).toBe(true);
    expect(rules.every((rule) => !/(^|,\s*)index(\s*,|$)/.test(rule))).toBe(
      true,
    );
  });

  test("the sitemap lists no draft or unpublished page", async ({
    request,
  }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("fema-lodge");
    expect(sitemap).not.toContain("respectful-travel-in-kiribati");
  });
});
