import type { Project } from "../../app/types/project";

// Synthetic QA data. Never import this module from app/ or production build config.
export function makeProject(overrides: Partial<Project> = {}): Project {
  return {
    id: "qa-fixture",
    slug: "qa-fixture",
    title: "Fixture pengujian",
    category: "practice",
    summary: "Data sintetis khusus pengujian.",
    role: "Peran pengujian",
    technologies: ["React"],
    featured: true,
    order: 1,
    thumbnail: {
      src: "/media/qa.webp",
      alt: "Layar pengujian utama",
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        src: "/media/qa-secondary.webp",
        alt: "Layar pengujian kedua",
        width: 1200,
        height: 800,
      },
    ],
    caseStudy: {
      overview: "Ringkasan QA",
      objective: "Tujuan QA",
      contributions: ["Kontribusi QA"],
      features: ["Fitur QA"],
      challenges: [{ problem: "Tantangan QA", solution: "Solusi QA" }],
      results: ["Hasil QA"],
    },
    ...overrides,
  };
}
