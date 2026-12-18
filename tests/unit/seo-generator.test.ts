import { afterEach, expect, it, vi } from "vitest";
import { makeProject } from "../fixtures/project";

const files = vi.hoisted(() => new Map<string, string>());
vi.mock("node:fs/promises", async (original) => ({
  ...(await original<typeof import("node:fs/promises")>()),
  writeFile: async (path: string, contents: string) =>
    files.set(path, contents),
  rm: async (path: string) => files.delete(path),
}));
vi.mock("../../app/content/projects.ts", () => ({
  publishedProjects: [makeProject()],
}));

afterEach(() => {
  files.clear();
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("generates the published URLs and advertises their sitemap", async () => {
  vi.stubEnv("VITE_SITE_URL", "https://qa.example");
  await import("../../scripts/generate-seo.ts");
  expect(files.get("build/client/sitemap.xml")).toContain(
    "https://qa.example/karya/qa-fixture</loc>",
  );
  expect(files.get("build/client/robots.txt")).toContain(
    "Sitemap: https://qa.example/sitemap.xml",
  );
});

it("removes a stale sitemap and its reference when the origin is cleared", async () => {
  files.set("build/client/sitemap.xml", "old sitemap");
  vi.stubEnv("VITE_SITE_URL", "");
  await import("../../scripts/generate-seo.ts");
  expect(files.has("build/client/sitemap.xml")).toBe(false);
  expect(files.get("build/client/robots.txt")).toContain("Allow: /");
  expect(files.get("build/client/robots.txt")).not.toContain("Sitemap:");
});
