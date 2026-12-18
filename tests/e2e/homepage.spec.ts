import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("development homepage reflows on phones and tablets", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:5173/");
  for (const width of [320, 390, 767, 768, 1023, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Lihat Karya", exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      `${width}px`,
    ).toBeLessThanOrEqual(width);
    if (width === 390 || width === 768) {
      await page.screenshot({
        path: testInfo.outputPath(`homepage-${width}.png`),
        fullPage: true,
      });
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test.describe("phone with enlarged text", () => {
  test.use({
    viewport: { width: 320, height: 640 },
    hasTouch: true,
    isMobile: true,
  });

  test("keeps contact and navigation accessible by touch", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("http://127.0.0.1:5173/");
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    await expect(page.locator("html")).toHaveCSS("font-size", "32px");
    expect(await page.evaluate(() => window.innerWidth)).toBe(320);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);

    const trigger = page.getByRole("button", { name: "Buka menu" });
    await trigger.tap();
    const menu = page.getByRole("navigation", { name: "Navigasi mobile" });
    await menu.getByRole("link", { name: "Kontak" }).tap();
    await expect(page.locator("#kontak")).toBeFocused();
    await expect(menu).toBeHidden();
    const form = page.getByRole("form", { name: "Formulir kontak" });
    await expect(form.getByLabel("Pesan")).toBeVisible();
    await expect(
      form.getByRole("button", { name: "Kirim Pesan" }),
    ).toBeDisabled();
    expect(
      await form.evaluate((element) => element.scrollWidth),
    ).toBeLessThanOrEqual(
      await form.evaluate((element) => element.clientWidth),
    );
  });
});

test("desktop homepage sections, preview selection and CTAs work", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("http://127.0.0.1:5173/");
  for (const id of ["beranda", "tentang", "keahlian", "karya", "kontak"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await page.getByRole("link", { name: "Lihat Karya", exact: true }).click();
  await expect(page).toHaveURL(/#karya$/);
  const choice = page.getByRole("button", { name: /^Komponen/ });
  await choice.focus();
  await page.keyboard.press("Enter");
  await expect(choice).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".home-featured .preview-art")).toHaveAttribute(
    "data-view",
    "1",
  );
  await expect(
    page.getByRole("button", { name: "Kirim Pesan" }),
  ).toBeDisabled();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.goto("http://127.0.0.1:5173/");
  await expect(page.locator(".hero-art")).toHaveCSS("opacity", "1");
  await page.screenshot({
    path: "test-results/homepage-desktop.png",
    fullPage: true,
  });
});

test("static homepage excludes unconfirmed copy and placeholder sections", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Farrel R P",
  );
  await expect(page.getByText("Placeholder", { exact: true })).toHaveCount(0);
  await expect(
    page.locator("#tentang, #keahlian, #karya, #kontak"),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Lihat Karya", exact: true }),
  ).toHaveCount(0);
});
