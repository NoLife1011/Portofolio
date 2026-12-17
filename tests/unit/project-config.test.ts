import { afterEach, describe, expect, it, vi } from "vitest";
import { makeProject } from "../fixtures/project";

afterEach(() => {
  vi.doUnmock("../../app/content/projects");
  vi.doUnmock("node:fs");
  vi.resetModules();
});

describe("Build config with isolated published records", () => {
  it("includes concrete study case URLs when approved records have local assets", async () => {
    vi.resetModules();
    vi.doMock("../../app/content/projects", () => ({
      publishedProjects: [makeProject()],
    }));
    vi.doMock("node:fs", () => ({
      existsSync: () => true,
      statSync: () => ({ isFile: () => true }),
    }));
    const { default: config } = await import("../../react-router.config");
    expect(config.prerender).toEqual(["/", "/karya/qa-fixture"]);
  });

  it("blocks build configuration when a referenced local screenshot is missing", async () => {
    vi.resetModules();
    vi.doMock("../../app/content/projects", () => ({
      publishedProjects: [makeProject()],
    }));
    vi.doMock("node:fs", () => ({
      existsSync: () => false,
      statSync: () => ({ isFile: () => false }),
    }));
    await expect(import("../../react-router.config")).rejects.toThrow(
      /File aset karya tidak ditemukan/,
    );
  });
});
