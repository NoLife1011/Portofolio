import type { ImageAsset, Project } from "../types/project";

function record(value: unknown, field: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error(`${field} harus berupa objek.`);
  return value as Record<string, unknown>;
}

function text(value: unknown, field: string): asserts value is string {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`${field} wajib diisi.`);
}

function textList(value: unknown, field: string): void {
  if (!Array.isArray(value)) throw new Error(`${field} harus berupa daftar.`);
  value.forEach((item, index) => text(item, `${field}[${index}]`));
}

function positiveNumber(value: unknown, field: string): void {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0)
    throw new Error(`${field} harus berupa angka positif.`);
}

export function localAssetPath(src: string): string | undefined {
  if (!src.startsWith("/")) return undefined;
  const pathname = decodeURIComponent(src.split(/[?#]/)[0]);
  if (
    pathname.startsWith("//") ||
    pathname.includes("\\") ||
    pathname.includes("\0") ||
    pathname.split("/").some((part) => part === "." || part === "..")
  )
    throw new Error(`Path aset tidak valid: ${src}`);
  return pathname;
}

function webUrl(value: unknown, field: string): void {
  text(value, field);
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${field} harus berupa URL lengkap.`);
  }
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password
  )
    throw new Error(`${field} harus menggunakan HTTP/HTTPS tanpa kredensial.`);
}

function image(value: unknown, field: string): void {
  const asset = record(value, field);
  text(asset.src, `${field}.src`);
  if (!localAssetPath(asset.src)) webUrl(asset.src, `${field}.src`);
  text(asset.alt, `${field}.alt`);
  positiveNumber(asset.width, `${field}.width`);
  positiveNumber(asset.height, `${field}.height`);
  if (asset.caption !== undefined) text(asset.caption, `${field}.caption`);
  if (asset.variants !== undefined) {
    if (!Array.isArray(asset.variants))
      throw new Error(`${field}.variants harus berupa daftar.`);
    const widths = new Set<number>();
    asset.variants.forEach((item, index) => {
      const variant = record(item, `${field}.variants[${index}]`);
      text(variant.src, `${field}.variants[${index}].src`);
      if (!localAssetPath(variant.src))
        webUrl(variant.src, `${field}.variants[${index}].src`);
      positiveNumber(variant.width, `${field}.variants[${index}].width`);
      if (widths.has(variant.width as number))
        throw new Error(`${field}.variants memiliki lebar duplikat.`);
      widths.add(variant.width as number);
    });
  }
}

export function validateProjects(value: unknown): asserts value is Project[] {
  if (!Array.isArray(value))
    throw new Error("Daftar karya harus berupa array.");
  const ids = new Set<string>();
  const slugs = new Set<string>();
  value.forEach((item, index) => {
    const field = `projects[${index}]`;
    const project = record(item, field);
    for (const key of ["id", "slug", "title", "summary", "role"])
      text(project[key], `${field}.${key}`);
    const id = project.id as string;
    const slug = project.slug as string;
    if (ids.has(id) || slugs.has(slug))
      throw new Error(`${field} memiliki ID atau slug duplikat.`);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
      throw new Error(`${field}.slug tidak valid.`);
    ids.add(id);
    slugs.add(slug);
    if (
      !["personal", "practice", "collaboration", "professional"].includes(
        project.category as string,
      )
    )
      throw new Error(`${field}.category tidak valid.`);
    if (typeof project.featured !== "boolean")
      throw new Error(`${field}.featured harus berupa boolean.`);
    if (typeof project.order !== "number" || !Number.isFinite(project.order))
      throw new Error(`${field}.order harus berupa angka terbatas.`);
    textList(project.technologies, `${field}.technologies`);
    image(project.thumbnail, `${field}.thumbnail`);
    if (!Array.isArray(project.gallery))
      throw new Error(`${field}.gallery harus berupa daftar.`);
    project.gallery.forEach((asset, number) =>
      image(asset, `${field}.gallery[${number}]`),
    );
    if (project.links !== undefined) {
      const links = record(project.links, `${field}.links`);
      for (const key of ["demo", "repository"])
        if (links[key] !== undefined)
          webUrl(links[key], `${field}.links.${key}`);
    }
    const study = record(project.caseStudy, `${field}.caseStudy`);
    for (const key of ["overview", "objective"])
      text(study[key], `${field}.caseStudy.${key}`);
    for (const key of ["contributions", "features", "results"])
      textList(study[key], `${field}.caseStudy.${key}`);
    if (study.learnings !== undefined)
      textList(study.learnings, `${field}.caseStudy.learnings`);
    if (!Array.isArray(study.challenges))
      throw new Error(`${field}.caseStudy.challenges harus berupa daftar.`);
    study.challenges.forEach((entry, number) => {
      const challenge = record(
        entry,
        `${field}.caseStudy.challenges[${number}]`,
      );
      text(
        challenge.problem,
        `${field}.caseStudy.challenges[${number}].problem`,
      );
      text(
        challenge.solution,
        `${field}.caseStudy.challenges[${number}].solution`,
      );
    });
  });
}

export function orderedProjects(projects: readonly Project[]): Project[] {
  return [...projects].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );
}

export function projectPaths(projects: readonly Project[]): string[] {
  return orderedProjects(projects).map((project) => `/karya/${project.slug}`);
}

export function projectImages(project: Project): ImageAsset[] {
  return [project.thumbnail, ...project.gallery];
}
