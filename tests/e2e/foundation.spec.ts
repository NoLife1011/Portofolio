import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("foundation supports keyboard, field descriptions and accessible states", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:5173/");
  await page.getByText("Lihat komponen dasar", { exact: true }).click();
  const button = page.getByRole("button", { name: "Coba tombol" });
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Tombol ditekan 1 kali.")).toBeVisible();
  await expect(page.getByLabel("Email contoh")).toHaveAccessibleDescription(
    "Masukkan alamat email yang valid.",
  );
  await expect(
    page.getByRole("button", { name: "Sedang memproses…" }),
  ).toBeDisabled();
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("foundation reflows and applies approved grid at each breakpoint", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:5173/");
  await page.getByText("Lihat komponen dasar", { exact: true }).click();
  for (const [width, columns] of [
    [320, 4],
    [390, 4],
    [768, 8],
    [1024, 12],
    [1440, 12],
  ]) {
    await page.setViewportSize({ width, height: 1000 });
    const grid = page
      .locator("#foundation-title")
      .locator("..")
      .locator("..")
      .locator(".grid");
    const columnCount = await grid.evaluate(
      (element) =>
        getComputedStyle(element).gridTemplateColumns.split(" ").length,
    );
    expect(columnCount).toBe(columns);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await page.screenshot({
    path: "test-results/foundation-desktop.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: "test-results/foundation-mobile.png",
    fullPage: true,
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("button", { name: "Coba tombol" })).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("development gallery is absent from static output", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Fondasi Desain" }),
  ).toHaveCount(0);
  await expect(page.getByLabel("Nama contoh")).toHaveCount(0);
});
