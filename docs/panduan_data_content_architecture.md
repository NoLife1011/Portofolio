# Data & Content Architecture v2.4

## Ringkasan praktis

Simpan konten dalam data TypeScript terpisah dari komponen. publishedProjects menjadi sumber karya publik. Validasi data sebelum build dan pastikan draft, fixture, serta informasi privat tidak masuk hasil publik.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui pemilik pada tahap Data & Content Architecture v2.4. **Typed Content-driven Architecture** memakai TypeScript lokal, strict mode, dan satu sumber konten publik. Melengkapi [Project Architecture v2.2](panduan_project_architecture.md), [Routing System v2.3](panduan_routing_system.md), [Technology Stack v2.1](panduan_technology_stack.md) dan [Design Freeze v2.0](panduan_design_finalization.md). Tidak ada perubahan token desain atau scope V1. Tidak membutuhkan database, CMS, atau API pembacaan konten; perubahan konten membutuhkan build dan deploy ulang. Skema berikut merupakan kontrak perencanaan, belum source code yang diimplementasikan atau diuji. Checklist publikasi adalah template, bukan bukti ada karya asli yang siap dipublikasikan.

## Struktur dan alur data

```text
app/
  content/
    profile.ts
    projects.ts
    skills.ts
    journey.ts
    navigation.ts
    contact.ts
    messages.ts
  types/
    profile.ts
    project.ts
    skill.ts
    journey.ts
    navigation.ts
    contact.ts
  lib/
    content.ts
    seo.ts
```

Data terkonfirmasi -> pemeriksaan manual dan validasi sebelum build -> konten publik -> beranda, karya unggulan, galeri, detail karya, metadata, sitemap dan daftar URL pre-render. `lib/content.ts` berisi fungsi seleksi/validasi yang dapat dipakai lintas build dan UI; tidak bergantung pada DOM. Tipe bersama di `types/`, tipe pengiriman form spesifik fitur tetap di `features/contact/contact.types.ts`. Buat file hanya ketika digunakan. Data publik kontak dan payload pesan pengunjung adalah tanggung jawab yang berbeda. Bentuk tipe navigasi dan saluran kontak dapat dilengkapi ketika dibutuhkan; Formspree dipilih sesuai [Contact Integration v2.7](panduan_contact_integration.md).

## Skema TypeScript

Contoh kontrak tipe berikut dapat dibagi ke file sesuai tanggung jawab. `ImageAsset` dideklarasikan sekali dan diimpor sebagai type oleh modul lain yang membutuhkan. Dimensi adalah ukuran intrinsik gambar yang positif; teks alternatif sesuai fungsi gambar. Aset dekoratif yang tidak bermakna bagi pembaca layar dapat memakai alt kosong; screenshot karya perlu deskripsi yang relevan. `Profile` tidak menyatakan bahwa narasi draft atau status ketersediaan telah terkonfirmasi.

```ts
export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  variants?: { src: string; width: number }[];
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  description: string;
  about?: string;
  avatar?: ImageAsset;
  availability?: { isAvailable: boolean; label: string };
}

export type ProjectCategory =
  | "personal" | "practice" | "collaboration" | "professional";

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

export interface Skill {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  relatedProjectIds?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface JourneyItem {
  id: string;
  title: string;
  organization?: string;
  type: "education" | "learning" | "work" | "project";
  startDate?: string;
  endDate?: string;
  ongoing?: boolean;
  description: string;
  relatedProjectIds?: string[];
}
```

## Isi dan penyajian

- Profil: Farrel R P, Frontend Developer; narasi mengikuti [Personal Branding](panduan_konten_personal_branding.md) dan harus dikonfirmasi sebelum publikasi. Foto/avatar dan status kerja hanya tampil jika tersedia dan disetujui. Jangan mengganti foto dengan siluet yang diklaim sebagai pemilik.
- Karya: satu record `Project` menggerakkan kartu, showcase, studi kasus, metadata dan rute; ringkasan dan kontribusi konsisten. Kategori ditampilkan jujur (pribadi, latihan, kolaborasi, profesional). Tidak membuat metrik atau tautan rekaan. `featured` memilih karya unggulan; `order` menjadi urutan tampilan. `id` stabil untuk relasi, `slug` stabil untuk URL. Perubahan slug publik mengikuti aturan redirect routing.
- Keahlian: kategori Dasar Web, Komponen & Interaksi, Alat Pengembangan, diisi kemampuan terkonfirmasi. Tidak menggunakan persentase kemampuan rekaan. `relatedProjectIds` opsional untuk bukti yang terkait dengan karya publik. Ikon sesuai aset yang diizinkan, bukan HTML/SVG bebas yang diinjeksikan.
- Perjalanan: data pendidikan, belajar, kerja atau proyek hanya sesuai fakta; tanggal opsional sesuai presisi yang diketahui, jangan membuat tanggal atau riwayat. Sembunyikan bila tidak ada data.
- Navigasi: anchor beranda dan `/karya/:slug` mengikuti routing. Hilangkan tautan section yang disembunyikan agar tidak menuju target kosong.
- Kontak: email/tautan sosial hanya jika valid dan disetujui; tidak memasukkan pesan pengunjung atau rahasia layanan ke data konten.
- Teks UI: bahasa Indonesia, `messages.ts` sebagai sumber label, CTA, teks status dan validasi; nama teknologi tetap asli. Belum membutuhkan library i18n atau language switcher.

Contoh `messages.ts` (bukan seluruh katalog):

```ts
export const messages = {
  navigation: {
    home: "Beranda", about: "Tentang", skills: "Keahlian",
    projects: "Karya", contact: "Kontak",
  },
  actions: {
    viewProjects: "Lihat Karya", contactMe: "Hubungi Saya",
    viewDetails: "Lihat Detail", sendMessage: "Kirim Pesan",
  },
  contact: {
    sending: "Mengirim pesan…",
    success: "Pesan berhasil dikirim.",
    error: "Status pengiriman belum dapat dikonfirmasi. Periksa koneksi sebelum mencoba lagi.",
    unavailable: "Layanan kontak sedang tidak tersedia.",
  },
} as const;
```

## Publication workflow

Draft -> Review -> Published. Status ini mengatur proses editorial, bukan kewajiban menambah field status pada `Project` publik. Draft asli dan materi privat disimpan di luar repository publik dan build; placeholder pengembangan terpisah dan tidak masuk `publishedProjects`. Menyembunyikan dengan kondisi UI atau `featured: false` tidak menjamin data privat aman. `featured` bukan status publikasi. Hanya karya yang disetujui dimasukkan ke daftar publik.

Checklist setiap karya:

1. Judul dan jenis sesuai fakta.
2. Kontribusi pribadi dikonfirmasi.
3. Teknologi benar-benar digunakan.
4. Screenshot asli dan berizin.
5. Tantangan dan solusi dijelaskan.
6. Hasil tidak mengandung klaim rekaan.
7. Slug unik dan tautan valid.
8. Pemilik menyetujui publikasi.

Validasi sebelum production build: periksa field wajib tidak kosong, keunikan ID dan slug, bentuk slug sesuai aturan routing, referensi ID publik yang valid, urutan yang dapat digunakan, dimensi/alt aset yang sesuai, keberadaan aset dan format URL. Tautan eksternal perlu diuji, bukan hanya diperiksa sintaks. Gagalkan build publikasi jika konten publik melanggar kontrak; array kosong boleh untuk pengembangan, tetapi bukan bukti kesiapan rilis. TypeScript tidak membuktikan fakta atau izin; pemeriksaan manusia tetap wajib. Detail implementasi validator dan fixture diuji pada tahap Testing Strategy. Tidak menambah dependensi validasi wajib tanpa kebutuhan.

## Integrasi routing dan build

```ts
// app/content/projects.ts
import type { Project } from "~/types/project";
export const publishedProjects: Project[] = [];
```

Array masih kosong karena karya asli belum diberikan. Daftar yang sama dipakai untuk galeri, filter karya unggulan, lookup slug, metadata/sitemap, dan daftar konkret `prerender` pada `react-router.config.ts`. Modul konten yang dipakai konfigurasi build tidak boleh mengandalkan React, `window`, DOM, atau import aset khusus bundler client. Gunakan tipe yang dihapus saat kompilasi dan referensi aset yang juga dapat dipahami proses build; konvensi path aset mengikuti [Asset Management v2.6](panduan_asset_management.md): media proyek menggunakan URL publik, varian opsional mempunyai rasio aspek yang sama dan lebar intrinsik positif; art direction dengan crop berbeda ditangani secara terpisah. Proyek yang belum dipublikasikan tidak memiliki route publik, dan slug tidak valid mengikuti aturan 404. Bagian publik tanpa data disembunyikan; jika belum ada karya publik, jangan menampilkan proyek fiktif atau CTA menuju anchor yang tidak ada. Integrasi dan reaksi terhadap data kosong perlu diuji.

## Privasi dan keamanan

Seluruh konten pada source publik, `public/`, HTML, payload navigasi dan bundle dapat dibaca pengunjung. Draft privat, kredensial dan materi yang belum diizinkan tidak dimasukkan ke sana. Variabel `VITE_` bersifat client-exposed dan bukan penyimpanan rahasia. Pesan pengunjung diproses oleh layanan kontak terpisah; kebijakan provider dan penyimpanan mengikuti [Contact Integration v2.7](panduan_contact_integration.md); retensi aktual dan pemberitahuan privasi belum ditetapkan. Referensi: [Vite Env Variables and Modes](https://vite.dev/guide/env-and-mode), [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering).

## DC-01–DC-14

| ID | Aturan |
| --- | --- |
| DC-01 | Menggunakan Typed Content-driven Architecture. |
| DC-02 | Memisahkan data dari komponen tampilan. |
| DC-03 | Menggunakan TypeScript strict. |
| DC-04 | Mengutamakan single source of truth. |
| DC-05 | Menggunakan data personal yang terkonfirmasi. |
| DC-06 | Tidak membuat karya atau pengalaman fiktif. |
| DC-07 | Menggunakan ID dan slug unik serta stabil. |
| DC-08 | Memisahkan draft dari konten publik. |
| DC-09 | Memvalidasi konten sebelum production build. |
| DC-10 | Menyembunyikan section publik tanpa data. |
| DC-11 | Memisahkan teks antarmuka dari komponen. |
| DC-12 | Mendukung static pre-rendering dan SEO. |
| DC-13 | Melindungi informasi pribadi dan kredensial. |
| DC-14 | Mematuhi Design Freeze v2.0. |

## Status dan tahap berikutnya

Persetujuan data tidak menyatakan data riil, source code, validator, screenshot, atau pengujian sudah lengkap. Penjelasan operasional tentang status editorial, referensi publik dan anchor kosong merupakan penjabaran aturan yang disetujui, bukan fitur baru. Design System Implementation v2.5 dan Asset Management v2.6 telah disetujui. Field opsional `variants` memperluas kontrak ImageAsset tanpa mengubah field lama. Contact Integration v2.7 disetujui. [SEO & Performance v2.8](panduan_seo_performance.md) disetujui: `publishedProjects` menjadi sumber sitemap, canonical dan metadata; konfigurasi site publik ditambahkan sesuai kebutuhan. Aset asli, konfigurasi Formspree, implementasi SEO, testing, deployment dan rencana pengerjaan masih terbuka.
