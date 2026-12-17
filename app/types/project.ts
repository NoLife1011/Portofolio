export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  variants?: { src: string; width: number }[];
}

export type ProjectCategory =
  "personal" | "practice" | "collaboration" | "professional";

export interface ProjectCaseStudy {
  overview: string;
  objective: string;
  contributions: string[];
  features: string[];
  challenges: { problem: string; solution: string }[];
  results: string[];
  learnings?: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  role: string;
  technologies: string[];
  thumbnail: ImageAsset;
  gallery: ImageAsset[];
  featured: boolean;
  order: number;
  links?: { demo?: string; repository?: string };
  caseStudy: ProjectCaseStudy;
}
