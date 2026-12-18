import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function expectHeadingBelowNavbar(page: Page, name: string) {
  const heading = page.getByRole("heading", { name, exact: true });
  const navbar = page.getByRole("banner");
  await expect(heading).toBeInViewport({ ratio: 1 });
  await expect
    .poll(async () => {
      const [title, header] = await Promise.all([
        heading.boundingBox(),
        navbar.boundingBox(),
      ]);
      return Boolean(title && header && title.y >= header.y + header.height);
    })
    .toBe(true);
}

test("desktop anchors, refresh and history work in the development shell", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("http://127.0.0.1:5173/");
  const scrollPositions = await page.evaluateHandle(() => {
    const positions: number[] = [];
    window.addEventListener("scroll", () => positions.push(window.scrollY));
    return positions;
  });
  await page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Karya", exact: true })
    .click();
  await expect(page).toHaveURL(/#karya$/);
  await expect(page.locator("#karya")).toBeFocused();
  await expectHeadingBelowNavbar(page, "Karya");
  await expect
    .poll(() =>
      scrollPositions.evaluate((positions) => new Set(positions).size),
    )
    .toBeGreaterThan(2);
  await expect(
    page
      .getByRole("navigation", { name: "Navigasi utama" })
      .getByRole("link", { name: "Karya", exact: true }),
  ).toHaveAttribute("aria-current", "location");
  await page.reload();
  await expectHeadingBelowNavbar(page, "Karya");
  await page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Beranda", exact: true })
    .click();
  await expect(page.locator("#beranda")).toBeFocused();
  await expect(page.locator("#home-title")).toBeInViewport({ ratio: 1 });
  await page.goBack();
  await expect(page).toHaveURL(/#karya$/);
  await expectHeadingBelowNavbar(page, "Karya");
  await page.goForward();
  await expect(page).toHaveURL(/#beranda$/);
  await expect(page.locator("#home-title")).toBeInViewport({ ratio: 1 });
});

test("reduced motion keeps section navigation and removes parallax", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("http://127.0.0.1:5173/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  const works = page.locator("#karya");
  expect(
    await works.evaluate(
      (section) => getComputedStyle(section, "::before").animationName,
    ),
  ).toBe("none");
  await page
    .getByRole("navigation", { name: "Navigasi utama" })
    .getByRole("link", { name: "Karya", exact: true })
    .click();
  await expect(works).toBeFocused();
  await expectHeadingBelowNavbar(page, "Karya");
});

test("mobile menu supports Escape, focus return and selection", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Buka menu" });
  await trigger.click();
  await expect(
    page.getByRole("navigation", { name: "Navigasi mobile" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Navigasi mobile" })
    .getByRole("link", { name: "Beranda" })
    .focus();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.press("Enter");
  await page
    .getByRole("navigation", { name: "Navigasi mobile" })
    .getByRole("link", { name: "Beranda" })
    .click();
  await expect(page.locator("#beranda")).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(
    page.getByRole("navigation", { name: "Navigasi mobile" }),
  ).toBeHidden();
  await page.screenshot({
    path: "test-results/shell-mobile.png",
    fullPage: true,
  });
});

test("mobile menu keeps its final link reachable on a short screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 280 });
  await page.goto("http://127.0.0.1:5173/");
  const trigger = page.getByRole("button", { name: "Buka menu" });
  await trigger.click();
  const navigation = page.getByRole("navigation", { name: "Navigasi mobile" });
  const bounds = await navigation.boundingBox();
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(280);
  await navigation.getByRole("link", { name: "Kontak" }).click();
  await expect(page.locator("#kontak")).toBeFocused();
  await expect(navigation).toBeHidden();
  await expectHeadingBelowNavbar(page, "Mari terhubung.");
});

test("skip link works and shell has no detected axe violations", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Lewati ke konten utama" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("missing paths and slugs return real static 404 with usable navigation", async ({
  page,
  browser,
  request,
}) => {
  for (const path of [
    "/halaman-tidak-ada",
    "/karya/slug-tidak-ada",
    "/assets/tidak-ada.js",
  ]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  const context = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await context.newPage();
  await staticPage.goto("http://127.0.0.1:4173/karya/slug-tidak-ada");
  await expect(
    staticPage.getByRole("heading", { name: "Halaman tidak ditemukan" }),
  ).toBeVisible();
  await staticPage.getByRole("link", { name: "Kembali ke beranda" }).click();
  await expect(staticPage).toHaveURL(/#beranda$/);
  await context.close();
  await page.goto("/halaman-tidak-ada");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("framework catches missing study cases and paths during client navigation", async ({
  page,
}) => {
  await page.goto("http://127.0.0.1:5173/karya/tidak-ada");
  await expect(
    page.getByRole("heading", { name: "Halaman tidak ditemukan" }),
  ).toBeVisible();
  await page
    .getByRole("main")
    .getByRole("link", { name: "Kembali ke beranda" })
    .click();
  await expect(page.locator("#beranda")).toBeFocused();
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "Halaman tidak ditemukan" }),
  ).toBeVisible();
  await page.goto("http://127.0.0.1:5173/halaman-tidak-ada");
  await expect(
    page.getByRole("heading", { name: "Halaman tidak ditemukan" }),
  ).toBeVisible();
});
