import { publishedProjects } from "./projects";
import { hasPublicContact } from "./contact";

export const navigation = [
  { id: "beranda", label: "Beranda", href: "/#beranda" },
  ...(import.meta.env.DEV
    ? [
        { id: "tentang", label: "Tentang", href: "/#tentang" },
        { id: "keahlian", label: "Keahlian", href: "/#keahlian" },
      ]
    : []),
  ...(publishedProjects.length || import.meta.env.DEV
    ? [{ id: "karya", label: "Karya", href: "/#karya" }]
    : []),
  ...(import.meta.env.DEV || hasPublicContact
    ? [{ id: "kontak", label: "Kontak", href: "/#kontak" }]
    : []),
] as const;

// Add Tentang, Keahlian and Kontak when their confirmed sections are available.
