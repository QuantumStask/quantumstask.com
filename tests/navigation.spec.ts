import { expect, test } from "@playwright/test";

test("a section link on a product page leads to that section, below the header", async ({
  page,
}) => {
  await page.goto("/products/qkits/");
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/#about$/);

  const headerHeight = (await page.locator("header").boundingBox())!.height;
  await expect
    .poll(async () => {
      const box = await page.locator("#about").boundingBox();
      return box ? Math.abs(box.y - headerHeight) : Infinity;
    })
    .toBeLessThanOrEqual(2);
});

test("the header gets a solid background after scrolling", async ({ page }) => {
  await page.goto("/");
  const header = page.locator("header");
  await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.mouse.wheel(0, 400);
  await expect(header).toHaveCSS("background-color", "rgb(11, 13, 18)");
});

test("the first keyboard stop skips to the content", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to links when the user turns it on");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens from the keyboard, keeps focus inside and closes with Escape", async ({
    page,
    browserName,
  }) => {
    await page.goto("/");
    const openButton = page.getByRole("button", { name: "Open menu" });
    const menu = page.getByRole("dialog", { name: "Menu" });
    await openButton.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toBeVisible();

    if (browserName !== "webkit") {
      for (let presses = 0; presses < 14; presses++) {
        await page.keyboard.press("Tab");
        const isOutside = await page.evaluate(() => {
          const focused = document.activeElement;
          return focused !== document.body && !focused?.closest("dialog");
        });
        expect(isOutside).toBe(false);
      }
    }

    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(openButton).toBeFocused();
  });

  test("closes and scrolls to the section when a link is chosen", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await menu.getByRole("link", { name: "Open Source" }).click();
    await expect(menu).toBeHidden();
    await expect(
      page.getByRole("heading", { name: "Built in the Open. Improved Together." }),
    ).toBeInViewport();
  });

  test("closes when the window becomes wide enough for the desktop navigation", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeVisible();
    await page.setViewportSize({ width: 1200, height: 800 });
    await expect(page.getByRole("dialog", { name: "Menu" })).toBeHidden();
    await expect(page.locator("html")).toHaveCSS("overflow-y", "visible");
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
  });
});
