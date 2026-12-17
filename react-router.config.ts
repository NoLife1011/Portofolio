import type { Config } from "@react-router/dev/config";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { publishedProjects } from "./app/content/projects";
import {
  localAssetPath,
  projectImages,
  projectPaths,
  validateProjects,
} from "./app/lib/content";

validateProjects(publishedProjects);
for (const project of publishedProjects) {
  for (const asset of projectImages(project)) {
    for (const src of [
      asset.src,
      ...(asset.variants ?? []).map((variant) => variant.src),
    ]) {
      const path = localAssetPath(src);
      if (path) {
        const file = resolve("public", `.${path}`);
        if (!existsSync(file) || !statSync(file).isFile())
          throw new Error(`File aset karya tidak ditemukan: ${src}`);
      }
    }
  }
}

// Public content drives both routing and the rendered showcase.
export default {
  ssr: false,
  prerender: ["/", ...projectPaths(publishedProjects)],
} satisfies Config;
