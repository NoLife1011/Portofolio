import { describe, expect, it } from "vitest";
import {
  validateProjects,
  orderedProjects,
  projectPaths,
  localAssetPath,
} from "~/lib/content";
import { makeProject } from "../fixtures/project";

describe("Public project validation", () => {
  it("accepts an empty development catalog and a complete record", () => {
    expect(() => validateProjects([])).not.toThrow();
    expect(() => validateProjects([makeProject()])).not.toThrow();
  });
  it("rejects duplicate IDs, duplicate slugs and malformed slugs", () => {
    expect(() =>
      validateProjects([makeProject(), makeProject({ slug: "other" })]),
    ).toThrow(/duplikat/);
    expect(() =>
      validateProjects([makeProject(), makeProject({ id: "other" })]),
    ).toThrow(/duplikat/);
    expect(() =>
      validateProjects([makeProject({ slug: "Invalid Slug" })]),
    ).toThrow(/slug/);
  });
  it("rejects missing text, malformed nested content and image dimensions", () => {
    expect(() => validateProjects([makeProject({ title: " " })])).toThrow(
      /title/,
    );
    expect(() =>
      validateProjects([{ ...makeProject(), caseStudy: null }]),
    ).toThrow(/caseStudy/);
    expect(() =>
      validateProjects([
        {
          ...makeProject(),
          thumbnail: { ...makeProject().thumbnail, width: 0 },
        },
      ]),
    ).toThrow(/width/);
    expect(() =>
      validateProjects([{ ...makeProject(), gallery: "invalid" }]),
    ).toThrow(/gallery/);
    expect(() =>
      validateProjects([
        {
          ...makeProject(),
          caseStudy: {
            ...makeProject().caseStudy,
            challenges: [{ problem: "", solution: "x" }],
          },
        },
      ]),
    ).toThrow(/problem/);
  });
  it("rejects unsafe links, credentials and asset traversal", () => {
    for (const demo of [
      "javascript:alert(1)",
      "https://user:password@example.com",
      "/relative",
    ])
      expect(() =>
        validateProjects([makeProject({ links: { demo } })]),
      ).toThrow();
    for (const path of [
      "/../secret",
      "/%2e%2e/secret",
      "//other.example/image.webp",
      "/media/..\\secret",
    ])
      expect(() => localAssetPath(path)).toThrow();
  });
  it("rejects invalid optional responsive variants and non-finite order", () => {
    expect(() =>
      validateProjects([
        {
          ...makeProject(),
          thumbnail: {
            ...makeProject().thumbnail,
            variants: [
              { src: "/small.webp", width: 400 },
              { src: "/duplicate.webp", width: 400 },
            ],
          },
        },
      ]),
    ).toThrow(/duplikat/);
    expect(() =>
      validateProjects([makeProject({ order: Number.NaN })]),
    ).toThrow(/order/);
  });
  it("sorts without mutating source and derives explicit public route paths", () => {
    const items = [
      makeProject({ id: "b", slug: "second", order: 2 }),
      makeProject({ id: "a", slug: "first", order: 1 }),
    ];
    expect(orderedProjects(items).map((project) => project.id)).toEqual([
      "a",
      "b",
    ]);
    expect(items[0].id).toBe("b");
    expect(projectPaths(items)).toEqual(["/karya/first", "/karya/second"]);
  });
});
