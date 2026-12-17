// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Home from "~/routes/home";

afterEach(cleanup);

describe("M01 development page", () => {
  it("renders an accessible initialization heading and development notice", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { name: "Halo, saya Farrel R P", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Pratinjau desktop · konten bertanda draf dan placeholder menunggu data asli.",
      ),
    ).toBeVisible();
  });
});
