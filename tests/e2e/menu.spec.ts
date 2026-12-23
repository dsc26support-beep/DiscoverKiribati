import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 800 } });

test.describe("mobile menu", () => {
  test("Esc closes the menu and returns focus to the toggle", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator('button[aria-controls="mobile-nav"]');

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");

    // Put focus on a link inside the menu, as a keyboard user would after
    // tabbing in; Esc must pull it back to the toggle, not leave it on a
    // link that has just disappeared.
    await page.locator("#mobile-nav a").first().focus();
    await expect(toggle).not.toBeFocused();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
  });

  test("the menu is closed after navigating to another page", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.locator('button[aria-controls="mobile-nav"]');

    await toggle.click();
    await page.locator("#mobile-nav a", { hasText: "Journal" }).click();
    await page.waitForURL("**/journal/");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
