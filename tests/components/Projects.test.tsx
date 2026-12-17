// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectCard } from "~/features/projects/components/ProjectCard";
import { ProjectDetail } from "~/features/projects/components/ProjectDetail";
import { ProjectShowcase } from "~/features/projects/components/ProjectShowcase";
import { makeProject } from "../fixtures/project";

afterEach(cleanup);
describe("Published project components", () => {
  it("links a card to its explicit slug and preserves intrinsic image dimensions", () => {
    render(
      <MemoryRouter>
        <ProjectCard project={makeProject()} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /Lihat Detail/ })).toHaveAttribute(
      "href",
      "/karya/qa-fixture",
    );
    expect(screen.getByRole("img")).toHaveAttribute("width", "1200");
  });
  it("switches previews manually and keeps focus on the selected control", () => {
    render(
      <MemoryRouter>
        <ProjectShowcase project={makeProject()} />
      </MemoryRouter>,
    );
    const button = screen.getByRole("button", {
      name: "Layar pengujian kedua",
    });
    button.focus();
    fireEvent.click(button);
    expect(button).toHaveFocus();
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      "/media/qa-secondary.webp",
    );
  });
  it("renders the case study and return link while omitting unavailable links", () => {
    render(
      <MemoryRouter>
        <ProjectDetail project={makeProject()} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Fixture pengujian",
    );
    expect(
      screen.getByRole("link", { name: "Kembali ke Karya" }),
    ).toHaveAttribute("href", "/#karya");
    expect(
      screen.getByRole("heading", { name: "Tantangan dan solusi" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("link", { name: "Coba Demo" }),
    ).not.toBeInTheDocument();
  });
});
