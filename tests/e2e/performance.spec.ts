import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("desktop initial transfer respects category and total budgets", async ({
  page,
  browser,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  const session = await page.context().newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  const response = await page.goto("/", { waitUntil: "networkidle" });
  expect(response?.headers()["content-encoding"]).toBe("gzip");
  const resources = await page.evaluate(() =>
    [
      ...performance.getEntriesByType("navigation"),
      ...performance.getEntriesByType("resource"),
    ].map((entry) => {
      const timing = entry as PerformanceResourceTiming;
      return {
        url: timing.name,
        encodedBodyBytes: timing.encodedBodySize,
        decodedBodyBytes: timing.decodedBodySize,
      };
    }),
  );
  const budgets = {
    javascript: 180000,
    css: 40000,
    htmlAndData: 50000,
    imagesAndFonts: 600000,
    other: 30000,
  };
  const totals = {
    javascript: 0,
    css: 0,
    htmlAndData: 0,
    imagesAndFonts: 0,
    other: 0,
  };
  for (const resource of resources) {
    // A zero body on an external URL may mean missing Timing-Allow-Origin evidence.
    expect(resource.encodedBodyBytes, resource.url).toBeGreaterThan(0);
    const path = new URL(resource.url).pathname;
    const category = /\.js$/.test(path)
      ? "javascript"
      : /\.css$/.test(path)
        ? "css"
        : /\.(webp|png|jpe?g|svg|avif|woff2?)$/.test(path)
          ? "imagesAndFonts"
          : path === "/" || /\.(html|data)$/.test(path)
            ? "htmlAndData"
            : "other";
    totals[category] += resource.encodedBodyBytes;
  }
  const totalBytes = Object.values(totals).reduce(
    (sum, value) => sum + value,
    0,
  );
  const report = {
    method: "Cold-cache Resource Timing encodedBodySize; headers excluded",
    phase:
      "Navigation through networkidle (500 ms quiet), no scrolling or interaction",
    viewport: page.viewportSize(),
    deviceScaleFactor: await page.evaluate(() => devicePixelRatio),
    browser: browser.version(),
    network:
      "Local loopback, unthrottled, gzip preview, cache disabled via CDP",
    buildIndexHtmlSha256: createHash("sha256")
      .update(await readFile("build/client/index.html"))
      .digest("hex"),
    totalsBytes: totals,
    budgetsBytes: budgets,
    totalBytes,
    totalBudgetBytes: 900000,
    resources,
    limits:
      "Current homepage only; original assets, configured provider, case studies and hosted compression remain unverified. This is not Lighthouse or field Web Vitals.",
  };
  const body = JSON.stringify(report, null, 2);
  await writeFile(testInfo.outputPath("initial-transfer.json"), body);
  await testInfo.attach("initial-transfer", {
    body,
    contentType: "application/json",
  });
  for (const category of Object.keys(budgets) as (keyof typeof budgets)[]) {
    expect(totals[category], category).toBeLessThanOrEqual(budgets[category]);
  }
  expect(totalBytes).toBeLessThanOrEqual(900000);
});
