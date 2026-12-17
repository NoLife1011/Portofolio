import { readFile, writeFile } from "node:fs/promises";

// Reuse generated absolute stylesheet URLs on deep error paths.
const home = await readFile("build/client/index.html", "utf8");
const stylesheets = [...home.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/g)]
  .map((match) => match[0])
  .join("\n");
if (!stylesheets) throw new Error("Generated stylesheet links were not found.");

await writeFile(
  "build/client/404.html",
  `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Halaman tidak ditemukan — Farrel R P</title>${stylesheets}</head>
<body><main id="main-content" class="min-h-screen bg-canvas px-5 py-14 text-content"><div class="mx-auto max-w-prose space-y-6"><h1>Halaman tidak ditemukan</h1><p>Alamat ini belum tersedia. Silakan kembali ke beranda.</p><a href="/#beranda" class="inline-flex min-h-11 items-center text-link underline underline-offset-4">Kembali ke beranda</a></div></main></body></html>`,
  "utf8",
);
console.log("Generated build/client/404.html");
