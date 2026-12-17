import { describe, expect, it } from "vitest";
import {
  normalizeOrigin,
  pageMetadata,
  profileStructuredData,
  serializeStructuredData,
  sitemapXml,
} from "~/lib/seo";

describe("Static SEO", () => {
  it("omits canonical without a domain and rejects unsafe or ambiguous origins", () => {
    expect(normalizeOrigin("")).toBeUndefined();
    expect(pageMetadata("Title", "Description", "/")).not.toContainEqual(
      expect.objectContaining({ rel: "canonical" }),
    );
    for (const value of [
      "http://example.com",
      "https://example.com/path",
      "https://user:pass@example.com",
    ])
      expect(() => normalizeOrigin(value)).toThrow();
  });
  it("creates absolute canonical and Open Graph URLs from one origin", () => {
    expect(
      pageMetadata(
        "Title",
        "Description",
        "/karya/example",
        "https://example.com",
      ),
    ).toContainEqual({
      tagName: "link",
      rel: "canonical",
      href: "https://example.com/karya/example",
    });
  });
  it("serializes confirmed profile data safely and escapes script-closing text", () => {
    const data = profileStructuredData("Farrel R P", "Frontend Developer");
    expect(data.mainEntity.name).toBe("Farrel R P");
    expect(serializeStructuredData({ name: "</script>" })).not.toContain("<");
  });
  it("creates a sitemap from explicit paths only and rejects foreign URLs and hashes", () => {
    expect(
      sitemapXml("https://example.com", ["/", "/karya/example"]),
    ).toContain("https://example.com/karya/example</loc>");
    expect(() => sitemapXml("", ["/"])).toThrow();
    expect(() =>
      sitemapXml("https://example.com", ["//other.example/"]),
    ).toThrow();
    expect(() => sitemapXml("https://example.com", ["/#karya"])).toThrow();
  });
});
