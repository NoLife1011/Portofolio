import { writeFile, rm } from "node:fs/promises";
import { loadEnv } from "vite";
import { publishedProjects } from "../app/content/projects.ts";
import { projectPaths } from "../app/lib/content.ts";
import { normalizeOrigin, sitemapXml } from "../app/lib/seo.ts";

const env = loadEnv("production", process.cwd(), "VITE_");
const origin = normalizeOrigin(env.VITE_SITE_URL ?? "");
if (origin) {
  await writeFile(
    "build/client/sitemap.xml",
    sitemapXml(origin, ["/", ...projectPaths(publishedProjects)]),
  );
} else {
  await rm("build/client/sitemap.xml", { force: true });
  console.log("Sitemap menunggu konfigurasi domain resmi.");
}
await writeFile(
  "build/client/robots.txt",
  `# Preview memakai meta noindex pada HTML.\nUser-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`,
);
