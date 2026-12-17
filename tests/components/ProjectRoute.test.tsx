// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProjectRoute, { meta } from "~/routes/project-detail";

vi.mock("~/content/projects", async () => {
  const { makeProject } = await import("../fixtures/project");
  return { publishedProjects: [makeProject()] };
});
afterEach(cleanup);

describe("Study case route with isolated QA content", () => {
  it("resolves published slugs through the actual route component", () => {
    render(
      <MemoryRouter initialEntries={["/karya/qa-fixture"]}>
        <Routes>
          <Route path="/karya/:slug" element={<ProjectRoute />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Fixture pengujian",
    );
    expect(meta({ params: { slug: "qa-fixture" } })).toContainEqual({
      name: "description",
      content: "Data sintetis khusus pengujian.",
    });
  });
  it("shows not found for an unpublished slug", () => {
    render(
      <MemoryRouter initialEntries={["/karya/unpublished"]}>
        <Routes>
          <Route path="/karya/:slug" element={<ProjectRoute />} />
        </Routes>
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Halaman tidak ditemukan",
    );
    expect(meta({ params: { slug: "unpublished" } })).toEqual([
      { title: "Karya tidak ditemukan — Farrel R P" },
    ]);
  });
});
