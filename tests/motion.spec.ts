import { expect, test } from "@playwright/test";

const section = "Have Something to Build?";

test("sections fade in when they scroll into view", async ({ page }) => {
  await page.goto("/");
  const block = page.locator("[data-reveal]").filter({ hasText: section });
  await expect(block).toHaveCSS("opacity", "0");
  await block.scrollIntoViewIfNeeded();
  await expect(block).toHaveCSS("opacity", "1");
});

test.describe("with reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("nothing moves and everything is visible", async ({ page }) => {
    for (const path of ["/", "/products/qdevtools/"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      for (const block of await page.locator("[data-reveal]").all()) {
        await expect(block).toHaveCSS("opacity", "1");
      }
    }
  });
});
