import type { MetaDescriptor } from "react-router";

export function normalizeOrigin(value: string): string | undefined {
  if (!value.trim()) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  )
    throw new Error(
      "Domain situs harus berupa origin HTTPS tanpa path atau kredensial.",
    );
  return url.origin;
}

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  siteOrigin = "",
): MetaDescriptor[] {
  const origin = normalizeOrigin(siteOrigin);
  const result: MetaDescriptor[] = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "id_ID" },
    { name: "twitter:card", content: "summary" },
  ];
  if (origin) {
    const url = new URL(path, origin);
    if (url.origin !== origin || url.search || url.hash)
      throw new Error("Path metadata tidak valid.");
    result.push(
      { tagName: "link", rel: "canonical", href: url.href },
      { property: "og:url", content: url.href },
    );
  }
  return result;
}

export function profileStructuredData(name: string, role: string, origin = "") {
  const url = normalizeOrigin(origin);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    ...(url ? { url: `${url}/` } : {}),
    mainEntity: { "@type": "Person", name, jobTitle: role },
  };
}

export function serializeStructuredData(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function sitemapXml(origin: string, paths: readonly string[]): string {
  const normalized = normalizeOrigin(origin);
  if (!normalized) throw new Error("Domain diperlukan untuk sitemap.");
  const escape = (value: string) =>
    value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  const urls = [...new Set(paths)]
    .map((path) => {
      const url = new URL(path, normalized);
      if (url.origin !== normalized || url.search || url.hash)
        throw new Error("Path sitemap tidak valid.");
      return `<url><loc>${escape(url.href)}</loc></url>`;
    })
    .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
}
