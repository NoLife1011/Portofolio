import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { gzipSync } from "node:zlib";

// Whole-build compression estimate. This does not measure initial network transfer.
const totals = {
  javascript: 0,
  css: 0,
  htmlAndData: 0,
  imagesAndFonts: 0,
  other: 0,
};
const budgets = {
  javascript: 180000,
  css: 40000,
  htmlAndData: 50000,
  imagesAndFonts: 600000,
  other: 30000,
};
for (const file of await readdir("build/client", {
  recursive: true,
  withFileTypes: true,
})) {
  if (
    !file.isFile() ||
    file.parentPath.includes(".vite") ||
    file.name.endsWith(".map")
  )
    continue;
  const extension = extname(file.name);
  const contents = await readFile(join(file.parentPath, file.name));
  const compressed = [
    ".js",
    ".css",
    ".html",
    ".json",
    ".xml",
    ".txt",
    ".data",
    ".svg",
  ].includes(extension)
    ? gzipSync(contents).length
    : contents.length;
  const category =
    extension === ".js"
      ? "javascript"
      : extension === ".css"
        ? "css"
        : [".html", ".data"].includes(extension)
          ? "htmlAndData"
          : [".webp", ".png", ".jpg", ".jpeg", ".svg", ".woff2"].includes(
                extension,
              )
            ? "imagesAndFonts"
            : "other";
  totals[category] += compressed;
}
await mkdir("test-results", { recursive: true });
await writeFile(
  "test-results/build-size-estimate.json",
  JSON.stringify(
    {
      method: "Whole-build gzip estimate, not initial transfer",
      totalsBytes: totals,
      categoryBudgetsBytes: budgets,
      totalBytes: Object.values(totals).reduce((sum, bytes) => sum + bytes, 0),
      totalBudgetBytes: 900000,
    },
    null,
    2,
  ),
);
console.log("Whole-build gzip estimates in bytes", totals);
