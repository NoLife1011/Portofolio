import { expect, test } from "@playwright/test";

test("preview metadata and confirmed structured data exist in initial HTML", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "Portofolio pribadi Farrel R P, Frontend Developer.",
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
    "content",
    "id_ID",
  );
  const data = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      "{}",
  );
  expect(data.mainEntity.name).toBe("Farrel R P");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
});

test("unconfigured contact sends no network request and cannot report success", async ({
  page,
}) => {
  let submissions = 0;
  let stripeRequests = 0;
  await page.route("**/*stripe.com/**", async (route) => {
    stripeRequests++;
    await route.abort();
  });
  await page.route("https://formspree.io/**", async (route) => {
    submissions++;
    await route.abort();
  });
  await page.goto("http://127.0.0.1:5173/#kontak");
  const form = page.getByRole("form", { name: "Formulir kontak" });
  await expect(
    form.getByRole("button", { name: "Kirim Pesan" }),
  ).toBeDisabled();
  await expect(
    form.getByText(
      "Layanan kontak belum tersedia. Silakan kembali lagi nanti.",
    ),
  ).toBeVisible();
  expect(submissions).toBe(0);
  expect(stripeRequests).toBe(0);
});
