import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("static home is accessible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    const response = await page.goto("http://127.0.0.1:4173/");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Halo, saya Farrel R P",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex, nofollow",
    );
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      "rgb(2, 6, 14)",
    );
    await expect(page.locator("body")).toHaveCSS(
      "background-image",
      /radial-gradient/,
    );
  } finally {
    await context.close();
  }
});

test("initial home has no automatically detected axe violations", async ({
  page,
}) => {
  await page.goto("/");
  const result = await new AxeBuilder({ page }).analyze();
  expect(result.violations).toEqual([]);
});
