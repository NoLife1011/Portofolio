import { describe, expect, it } from "vitest";
import config from "../../react-router.config";

describe("M01 static configuration", () => {
  it("disables runtime SSR and pre-renders the home route", () => {
    expect(config.ssr).toBe(false);
    expect(config.prerender).toContain("/");
  });
});
