import { expect, test, type Page } from "@playwright/test";
import { products } from "../src/data/products";

const diagramProducts = products.filter(({ diagram }) => diagram);
const moduleOf = (page: Page, slug: string) => page.locator(`[data-module="${slug}"]`);

test("pointing at a module highlights it and dims the others", async ({ page }) => {
  await page.goto("/");
  await moduleOf(page, "qsource").hover();
  for (const { slug } of diagramProducts) {
    await expect(moduleOf(page, slug)).toHaveAttribute(
      "data-emphasis",
      slug === "qsource" ? "active" : "dimmed",
    );
  }
  await page.getByRole("heading", { level: 1 }).hover();
  await expect(moduleOf(page, "qsource")).toHaveAttribute("data-emphasis", "none");
});

test("focusing a product link highlights its module", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "QServer Infrastructure" }).first().focus();
  await expect(moduleOf(page, "qserver")).toHaveAttribute("data-emphasis", "active");
});

test("clicking a module opens the product page, where it stays highlighted", async ({ page }) => {
  await page.goto("/");
  await moduleOf(page, "qdevtools").click();
  await expect(page).toHaveURL(/\/products\/qdevtools\/$/);
  await expect(moduleOf(page, "qdevtools")).toHaveAttribute("data-emphasis", "active");
});

test.describe("on a touch screen", () => {
  test.use({ hasTouch: true, viewport: { width: 375, height: 812 } });

  test("tapping a module highlights it without leaving the page", async ({ page }) => {
    await page.goto("/");
    await moduleOf(page, "qkits").tap();
    await expect(moduleOf(page, "qkits")).toHaveAttribute("data-emphasis", "active");
    await expect(page).toHaveURL(/\/$/);
  });
});
