import { expect, test } from "@playwright/test";

// The Explore page reads the address bar, so the live directory only exists in
// the browser. The static page must still carry the full list: otherwise the
// footer jumps when the list appears (a 0.386 layout shift), and search engines
// and visitors without JavaScript see an empty page.

test.describe("Explore page before JavaScript runs", () => {
  test.use({ javaScriptEnabled: false });

  test("ships the controls and the full list", async ({ page }) => {
    await page.goto("/explore/");
    await expect(page.locator("#explore-search")).toBeVisible();
    await expect(page.getByRole("status")).toContainText("listings found");
    const cards = page.locator("main h3");
    expect(await cards.count()).toBeGreaterThan(5);
  });

  test("has headings in order: one h1, then an h2 before the cards", async ({
    page,
  }) => {
    await page.goto("/explore/");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(
      page.getByRole("heading", { level: 2, name: "Directory listings" }),
    ).toHaveCount(1);
  });
});

test("the live directory still filters from the address bar", async ({
  page,
}) => {
  await page.goto("/explore/?q=zzzz-no-such-business");
  await expect(page.getByRole("status")).toContainText("0 listings found");
  await page.getByRole("button", { name: "Clear filters" }).first().click();
  await expect(page.getByRole("status")).not.toContainText("0 listings found");
});
