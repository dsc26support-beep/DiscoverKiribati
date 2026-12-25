import { expect, test } from "@playwright/test";

// The home page hero is a scroll-driven film (components/ScrollHero.tsx).
// These guard what must always hold, whether or not a browser can play the
// video: one h1, a reserved scroll height (no layout shift), captions that
// change as you scroll, and a calm fallback for reduced motion.

const hero = "section[data-hero]";

test.describe("home hero", () => {
  test("has one h1 and reserves its scroll height from the first paint", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const box = await page.locator(hero).boundingBox();
    const viewport = page.viewportSize();
    expect(box!.height).toBeGreaterThan(viewport!.height * 2);
  });

  test("changes caption as the visitor scrolls", async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("load");
    const section = page.locator(hero);
    const top = await section.evaluate(
      (el) => el.getBoundingClientRect().top + window.scrollY,
    );
    const height = (await section.boundingBox())!.height;
    const viewportHeight = page.viewportSize()!.height;
    const range = height - (viewportHeight - 64);

    const lastTitle = page.getByRole("heading", { name: "Plan your journey" });
    await page.evaluate((y) => window.scrollTo(0, y), top + range);
    await expect(lastTitle).toBeVisible();
    // The first caption has the same button, hidden once scrolling starts.
    await expect(
      page.locator(`${hero} a`, { hasText: "Explore the Islands" }).last(),
    ).toBeVisible();

    // Back at the top the first caption returns.
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(
      page.getByRole("heading", { level: 1, name: "Discover Kiribati" }),
    ).toBeVisible();
  });

  test("the skip link jumps past the film to the search box", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Skip intro" }).click();
    await expect(page).toHaveURL(/#after-hero$/);
    await expect(page.locator("section#after-hero")).toBeInViewport();
  });

  test("shows no draft notice once permission is confirmed, and never calls the film artwork", async ({
    page,
  }) => {
    await page.goto("/");
    // heroFootage.cleared is true in lib/config.ts, and no credit is set.
    await expect(page.getByText(/Draft hero footage/i)).toHaveCount(0);
    // The film is photographs, so it must not claim to be generated artwork.
    await expect(page.getByText(/generated artwork/i)).toHaveCount(0);
  });
});

test.describe("hero with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("is a normal one-screen hero with the calls to action", async ({
    page,
  }) => {
    await page.goto("/");
    const box = await page.locator(hero).boundingBox();
    expect(box!.height).toBeLessThan(page.viewportSize()!.height);
    await expect(
      page.getByRole("link", { name: "Explore the Islands" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Discover Local Experiences" }),
    ).toBeVisible();
    // No film is fetched.
    expect(await page.locator("video").getAttribute("src")).toBeNull();
  });
});
