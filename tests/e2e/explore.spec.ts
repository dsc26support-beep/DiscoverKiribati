import { expect, test } from "@playwright/test";

test.describe("explore filters and the URL", () => {
  test("filters are written to the URL and restored on reload", async ({
    page,
  }) => {
    await page.goto("/explore/");
    await page.fill("#explore-search", "tours");
    await page.selectOption("#explore-category", "tours-activities");

    await expect
      .poll(() => new URL(page.url()).search)
      .toBe("?q=tours&category=tours-activities");
    const status = page.locator("[role=status]");
    const before = await status.innerText();

    await page.reload();
    await expect(page.locator("#explore-search")).toHaveValue("tours");
    await expect(page.locator("#explore-category")).toHaveValue(
      "tours-activities",
    );
    await expect(status).toHaveText(before);
  });

  test("unknown values in a link are ignored", async ({ page }) => {
    await page.goto("/explore/?category=bogus&island=Atlantis");
    await expect(page.locator("#explore-category")).toHaveValue("all");
    await expect(page.locator("#explore-island")).toHaveValue("all");
  });

  test("Clear filters empties the URL", async ({ page }) => {
    await page.goto("/explore/?q=tours");
    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect.poll(() => new URL(page.url()).search).toBe("");
    await expect(page.locator("#explore-search")).toHaveValue("");
  });
});
