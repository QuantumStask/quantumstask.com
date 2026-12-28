import { expect, test } from "@playwright/test";
import { siteConfig } from "../src/config/site";
import { productPath, products } from "../src/data/products";

const pagePaths = ["/", ...products.map(({ slug }) => productPath(slug))];

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page shows every section", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Build Beyond Boundaries.");
    for (const name of [
      "One Ecosystem. Multiple Possibilities.",
      "Products",
      "Technology Should Empower, Not Complicate.",
      "Built in the Open. Improved Together.",
      "A Technology Ecosystem with a Purpose.",
      "Have Something to Build?",
    ]) {
      await expect(
        page.getByRole("main").getByRole("heading", { name, exact: true }),
      ).toBeVisible();
    }
    for (const block of await page.locator("[data-reveal]").all()) {
      await expect(block).toHaveCSS("opacity", "1");
    }
  });
});

test("every product has its own page, title and description", async ({ page }) => {
  const descriptions = new Set<string | null>();
  for (const { slug, name, description, category } of products) {
    await page.goto(productPath(slug));
    await expect(page).toHaveTitle(`${name} – ${siteConfig.name}`);
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
    await expect(page.getByRole("main")).toContainText(description);
    await expect(page.getByRole("main")).toContainText(category);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${siteConfig.url}${productPath(slug)}`,
    );
    descriptions.add(await page.locator('meta[name="description"]').getAttribute("content"));
  }
  expect(descriptions.size).toBe(products.length);
});

test("an unknown address shows the branded 404 page", async ({ page }) => {
  const response = await page.goto("/products/unknown/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found.");
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Build Beyond Boundaries.");
});

test("search engines get a sitemap, robots rules and organization data", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pagePaths) {
    expect(sitemap).toContain(`<loc>${siteConfig.url}${path}</loc>`);
  }
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`Sitemap: ${siteConfig.url}/sitemap.xml`);

  await page.goto("/");
  const organization = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}",
  );
  expect(organization).toMatchObject({ "@type": "Organization", name: siteConfig.name });
  expect((await request.get(new URL(organization.logo).pathname)).ok()).toBe(true);
});

test("no page contains placeholder text or a link that leads nowhere", async ({ page }) => {
  for (const path of [...pagePaths, "/404.html"]) {
    await page.goto(path);
    const ids = await page.locator("[id]").evaluateAll((all) => all.map(({ id }) => id));
    const hrefs = await page
      .locator("a")
      .evaluateAll((all) => all.map((link) => link.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      expect(href, `link on ${path}`).toMatch(/^(\/|https:\/\/github\.com\/QuantumStask|mailto:|#main$)/);
      const [target, hash] = href.split("#");
      if (hash && (target === path || target === "")) expect(ids).toContain(hash);
    }
    expect(await page.locator("body").innerText()).not.toMatch(/\[[A-Z ]+\]|lorem ipsum|undefined/i);
  }
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`nothing overflows the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [...pagePaths, "/404.html"]) {
      await page.goto(path);
      const overflowing = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        const texts = [...document.querySelectorAll("h1,h2,h3,p,a,span,dt,dd,li")];
        return texts
          .filter((element) => element.checkVisibility())
          .filter((element) => {
            const { left, right } = element.getBoundingClientRect();
            return left < 0 || right > limit || element.scrollWidth > element.clientWidth + 1;
          })
          .filter((element) => getComputedStyle(element).display !== "inline")
          .filter((element) => !element.matches(".sr-only"))
          .map((element) => `${element.tagName}: ${element.textContent?.slice(0, 40)}`);
      });
      expect(overflowing, path).toEqual([]);
      const { scrollWidth, clientWidth } = await page.evaluate(() => document.documentElement);
      expect(scrollWidth, path).toBe(clientWidth);
    }
  });
}
