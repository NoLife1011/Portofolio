# Panduan konten dan aset

- [Panduan Konten Personal Branding](#panduan-konten-personal-branding)
- [Data & Content Architecture v2.4](#panduan-data-content-architecture)
- [Asset Management v2.6 — Optimized Cinematic Asset System](#panduan-asset-management)
- [Asset Registry — template v2.6](#asset-registry)

<a id="panduan-konten-personal-branding"></a>

## Panduan Konten Personal Branding

### Ringkasan praktis

Tampilkan Farrel R P sebagai Frontend Developer untuk recruiter. Gunakan bahasa Indonesia dan fakta yang dikonfirmasi pemilik. Lengkapi karya, kemampuan, pengalaman, dan kontak sebelum publikasi.

### Identitas dan audiens

- Nama acuan: Farrel R P.
- Peran utama: Frontend Developer.
- Audiens utama: recruiter.
- Nada bahasa: tenang, ramah, jelas, dan konkret.
- Bahasa awal: Indonesia.

Nama mengikuti draft awal dan dapat disesuaikan oleh pemilik. Semua deskripsi berikut adalah draft untuk ditinjau, bukan bukti kemampuan atau pengalaman.

### Hero

- Judul: **Halo, saya Farrel R P**.
- Peran: **Frontend Developer**.
- Draft deskripsi: “Saya berfokus membangun antarmuka web yang responsif, nyaman digunakan, dan memiliki interaksi yang rapi.”
- Tombol: **Lihat Karya** dan **Hubungi Saya**.
- Status terbuka untuk pekerjaan atau kolaborasi hanya ditampilkan setelah dikonfirmasi.

### Tentang

Draft singkat: “Saya sedang mengembangkan kemampuan di bidang frontend dengan fokus pada tata letak responsif, komponen antarmuka, dan interaksi web. Portofolio ini menjadi tempat saya membagikan proyek serta proses belajar saya.”

Sesuaikan narasi dengan keadaan sebenarnya sebelum publikasi. Hindari klaim pengalaman profesional, hasil bisnis, atau kemampuan yang belum dikonfirmasi.

### Keahlian

React dan Tailwind CSS merupakan teknologi yang dipilih untuk membangun portofolio ini; pilihan tersebut tidak otomatis menyatakan tingkat penguasaan pemilik.

Siapkan kategori Dasar Web, Komponen & Interaksi, dan Alat Pengembangan. Isi dengan kemampuan yang dikonfirmasi pemilik. Jangan mengisi kategori kosong dengan daftar teknologi rekaan.

### Karya

Kumo, Loka, dan Sora UI dari dokumen awal bukan karya pemilik. Jangan menampilkan nama, screenshot, atau deskripsinya sebagai pengalaman nyata.

Selama pengembangan, gunakan slot berlabel **Proyek 01 — Placeholder**, **Proyek 02 — Placeholder**, dan **Proyek 03 — Placeholder**, disertai keterangan “Konten dan gambar proyek akan ditambahkan.” Hindari tautan demo palsu.

Setiap proyek asli membutuhkan:

| Data | Isi yang diperlukan |
| --- | --- |
| Judul dan jenis | Nama proyek; pribadi, latihan, kolaborasi, atau profesional |
| Ringkasan | Tujuan dan fitur utama dalam 1–2 kalimat |
| Peran | Kontribusi pribadi, termasuk batas kontribusi pada proyek tim |
| Teknologi | Teknologi yang benar-benar digunakan |
| Visual | Screenshot asli dengan keterangan yang sesuai |
| Implementasi | Tantangan frontend dan cara menyelesaikannya |
| Hasil | Fitur yang selesai, pembelajaran, atau hasil terukur yang memiliki bukti |
| Tautan | Demo dan repositori jika tersedia serta boleh dibagikan |

Halaman detail menyajikan informasi tersebut secara ringkas dan mudah dipindai. Proyek latihan tetap layak ditampilkan dengan label yang jujur.

### Perjalanan

Isi dengan perjalanan belajar atau pengalaman yang diberikan pemilik. Jangan menggunakan tahun 2025–2026, jabatan, atau pencapaian dari draft awal sebagai fakta. Sembunyikan bagian ini dari versi publik apabila datanya belum tersedia.

### Kontak

- Judul: **Mari Terhubung**.
- Draft ajakan: “Untuk peluang kerja atau diskusi seputar frontend, silakan hubungi saya melalui formulir atau saluran berikut.”
- Field: Nama, Email, Pesan.
- Tombol: Kirim Pesan.
- Status: Mengirim pesan…, Pesan berhasil dikirim, Pesan belum terkirim. Silakan coba lagi.

Email dan tautan GitHub/LinkedIn menyusul dari pemilik. Alamat contoh dalam draft awal tidak boleh digunakan sebagai tujuan kontak nyata.

### Pengelolaan konten

Pisahkan data profil, navigasi, keahlian, perjalanan, proyek, kontak, dan teks antarmuka dari komponen. Tandai data sementara secara eksplisit, misalnya dengan status placeholder. Struktur dapat diperluas untuk bahasa lain tanpa menambahkan pengalih bahasa pada versi pertama.

<a id="panduan-data-content-architecture"></a>

## Data & Content Architecture v2.4

### Ringkasan praktis

Simpan konten dalam data TypeScript terpisah dari komponen. publishedProjects menjadi sumber karya publik. Validasi data sebelum build dan pastikan draft, fixture, serta informasi privat tidak masuk hasil publik.

### Status dan ruang lingkup

Disetujui pemilik pada tahap Data & Content Architecture v2.4. **Typed Content-driven Architecture** memakai TypeScript lokal, strict mode, dan satu sumber konten publik. Melengkapi [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system), [Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack) dan [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization). Tidak ada perubahan token desain atau scope V1. Tidak membutuhkan database, CMS, atau API pembacaan konten; perubahan konten membutuhkan build dan deploy ulang. Skema berikut merupakan kontrak perencanaan, belum source code yang diimplementasikan atau diuji. Checklist publikasi adalah template, bukan bukti ada karya asli yang siap dipublikasikan.

### Struktur dan alur data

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

Data terkonfirmasi -> pemeriksaan manual dan validasi sebelum build -> konten publik -> beranda, karya unggulan, galeri, detail karya, metadata, sitemap dan daftar URL pre-render. `lib/content.ts` berisi fungsi seleksi/validasi yang dapat dipakai lintas build dan UI; tidak bergantung pada DOM. Tipe bersama di `types/`, tipe pengiriman form spesifik fitur tetap di `features/contact/contact.types.ts`. Buat file hanya ketika digunakan. Data publik kontak dan payload pesan pengunjung adalah tanggung jawab yang berbeda. Bentuk tipe navigasi dan saluran kontak dapat dilengkapi ketika dibutuhkan; Formspree dipilih sesuai [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration).

### Skema TypeScript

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

### Isi dan penyajian

- Profil: Farrel R P, Frontend Developer; narasi mengikuti [Personal Branding](panduan_konten_personal_branding.md#panduan-konten-personal-branding) dan harus dikonfirmasi sebelum publikasi. Foto/avatar dan status kerja hanya tampil jika tersedia dan disetujui. Jangan mengganti foto dengan siluet yang diklaim sebagai pemilik.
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

### Publication workflow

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

### Integrasi routing dan build

```ts
// app/content/projects.ts
import type { Project } from "~/types/project";
export const publishedProjects: Project[] = [];
```

Array masih kosong karena karya asli belum diberikan. Daftar yang sama dipakai untuk galeri, filter karya unggulan, lookup slug, metadata/sitemap, dan daftar konkret `prerender` pada `react-router.config.ts`. Modul konten yang dipakai konfigurasi build tidak boleh mengandalkan React, `window`, DOM, atau import aset khusus bundler client. Gunakan tipe yang dihapus saat kompilasi dan referensi aset yang juga dapat dipahami proses build; konvensi path aset mengikuti [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management): media proyek menggunakan URL publik, varian opsional mempunyai rasio aspek yang sama dan lebar intrinsik positif; art direction dengan crop berbeda ditangani secara terpisah. Proyek yang belum dipublikasikan tidak memiliki route publik, dan slug tidak valid mengikuti aturan 404. Bagian publik tanpa data disembunyikan; jika belum ada karya publik, jangan menampilkan proyek fiktif atau CTA menuju anchor yang tidak ada. Integrasi dan reaksi terhadap data kosong perlu diuji.

### Privasi dan keamanan

Seluruh konten pada source publik, `public/`, HTML, payload navigasi dan bundle dapat dibaca pengunjung. Draft privat, kredensial dan materi yang belum diizinkan tidak dimasukkan ke sana. Variabel `VITE_` bersifat client-exposed dan bukan penyimpanan rahasia. Pesan pengunjung diproses oleh layanan kontak terpisah; kebijakan provider dan penyimpanan mengikuti [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration); retensi aktual dan pemberitahuan privasi belum ditetapkan. Referensi: [Vite Env Variables and Modes](https://vite.dev/guide/env-and-mode), [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering).

### DC-01–DC-14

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

<a id="panduan-asset-management"></a>

## Asset Management v2.6 — Optimized Cinematic Asset System

### Ringkasan praktis

Gunakan aset asli atau berizin, gambar responsif, dan format yang hemat ukuran. Target awal gambar dan font maksimal 600 KB. Catat izin di bagian [Register aset](#asset-registry).

### Status dan ruang lingkup

Disetujui pemilik. Melengkapi [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture) dan [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation). Silent Midnight, Anonymous Character, Cinematic Brush dan seluruh token baseline tidak berubah. Prinsip: visual quality, performance, authenticity, maintainability. Tidak ada aset final yang dibuat atau lisensi file individual yang telah diverifikasi dalam pembaruan dokumentasi ini.

### Kategori dan art direction

- Artistic: ilustrasi siluet anonim orisinal/berizin, dry brush, lunar ornament, abstract fluid. Ilustrasi hero mendukung identitas profesional, tidak mendominasi; mobile lebih ringkas. Ornamen reusable dan opsional, tidak perlu membuat ilustrasi tiap section.
- Project: screenshot, thumbnail dan galeri karya asli yang diizinkan; detail antarmuka tetap tajam, bukan screenshot rekaan.
- Typography: Knewave, Plus Jakarta Sans, Inter; Yuji Boku opsional. Ikuti peran dan weight baseline v1.5.
- Interface: Lucide React, SVG, favicon dan Open Graph. Logo brand mengikuti izin yang berlaku.

### Struktur folder

```text
app/assets/
  illustrations/hero/
  decorations/brush/
  decorations/lunar/
  decorations/abstract/
  images/profile/
public/
  media/projects/[project-slug]/thumbnail/
  media/projects/[project-slug]/gallery/
  fonts/knewave/
  fonts/plus-jakarta-sans/
  fonts/inter/
  fonts/yuji-boku/  # hanya jika digunakan
  og/
  favicon.svg
  robots.txt
docs/
  panduan_konten_personal_branding.md
```

Aset artistik yang diimpor Vite mendapat pemrosesan/hash sesuai build; `public/` disalin tanpa transformasi. Media proyek memakai referensi URL publik yang dapat dipakai konfigurasi pre-render tanpa import khusus bundler. Sesuaikan base URL hosting saat implementasi, termasuk akses langsung studi kasus. `public/` dan bundle hanya berisi aset yang telah diizinkan. Master berat, referensi privat, dan draft rahasia di luar repo/build publik. Buat folder sesuai kebutuhan.

### Format dan budget

| Format | Penggunaan |
| --- | --- |
| SVG | Ikon/ornamen vektor yang sesuai; gunakan sumber terpercaya, jangan injeksi SVG/HTML tak tepercaya |
| WebP | Format raster utama untuk ilustrasi dan screenshot |
| AVIF | Alternatif selektif jika hasil kompresi dan kualitas lebih baik |
| PNG | Transparansi/lossless jika diperlukan |
| JPEG | Fallback jika diperlukan |
| WOFF2 | Font website, sesuai izin |

| Aset | Budget target |
| --- | ---: |
| Hero mobile | 150 KB |
| Hero desktop | 250 KB |
| Project thumbnail | 80 KB |
| Featured preview | 250 KB |
| Case study screenshot | 300 KB |
| Decorative SVG | 15 KB |
| Initial font payload (total) | 180 KB |

Target gabungan gambar dan font yang ditransfer pada tampilan awal beranda: maksimal 600 KB (target internal, bukan hasil pengukuran atau jaminan). Angka per file adalah target varian yang dikirim, font dihitung agregat. Budget total tetap mengikat meskipun masing-masing aset memenuhi target sendiri; tidak semua maksimum per file dapat dipakai sekaligus. Ukur cold-cache pada viewport desktop/mobile dengan DPR representatif; catat kondisi jaringan dan aset yang benar-benar dimuat pada awal. Budget HTML/CSS/JS dan transfer total 900 KB mengikuti [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance); 600 KB gambar/font tetap mengikat. Jika melampaui target, optimalkan resolusi, kompresi, loading dan ornamen tanpa mengubah identitas atau mengurangi keterbacaan screenshot. Dokumentasikan pengecualian yang memerlukan persetujuan.

### Responsive images

| Aset | Kandidat lebar intrinsik |
| --- | --- |
| Hero mobile | 480, 768 px |
| Hero desktop | 640, 960, 1280 px |
| Foto profil | 320, 640 px |
| Thumbnail | 400, 800 px |
| Featured preview | 640, 960, 1280 px |
| Case study | 768, 1280, 1600 px |
| Open Graph | 1200 x 630 px |

Kandidat, bukan kewajiban membuat semua varian. Gunakan `srcSet` dengan deskriptor lebar yang benar, `sizes` sesuai layout nyata dan `picture` untuk format atau art direction berbeda. Set dimensi intrinsik atau aspect-ratio yang sesuai agar tidak terjadi layout shift; jika crop mobile berbeda, sediakan dimensi sesuai sumber. Aset informatif memakai alt yang relevan, dekorasi murni alt kosong/aria-hidden sesuai jenis. Jangan mengorbankan detail teks pada screenshot.

Kontrak `ImageAsset` v2.4 diperluas secara kompatibel:

```ts
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  variants?: { src: string; width: number }[];
}
```

Varian opsional memiliki rasio aspek sama, lebar positif sesuai ukuran aktual dan URL aset publik valid; crop berbeda ditangani melalui sumber art direction terpisah. Definisikan tipe sekali, bukan duplikasi di modul lain. Validasi sebelum build.

### Loading dan font

Critical: aset LCP tidak lazy; `fetchPriority="high"` selektif berdasarkan pengukuran. Normal: aset awal yang bukan prioritas. Lazy: galeri dan gambar di bawah viewport. On demand: varian resolusi tinggi ketika preview/lightbox benar-benar dipilih; tidak menambah lightbox baru di luar scope. Preview awal tidak mengunduh semua gambar besar. Aset dekoratif tidak menghalangi konten.

Self-host WOFF2 jika izin/aset memungkinkan, `font-display: swap`, fallback sesuai peran, weight/glyph yang benar-benar diperlukan. Knewave 400; Plus Jakarta Sans 600–800; Inter 400–600; Yuji Boku 400 opsional dan tidak dimuat jika tak dipakai. Preload hanya font yang terbukti penting; gunakan URL dan konfigurasi crossorigin sesuai pemuatan aktual. Periksa rendering, fallback, layout shift, lisensi dan atribusi setiap file; simpan pemberitahuan lisensi yang diwajibkan. Jangan menganggap pemilihan font berarti file sudah tersedia.

### Pipeline dan penamaan

Original asset -> review keaslian, privasi dan izin -> resize/crop/kompresi -> export -> [asset registry](panduan_konten_personal_branding.md#asset-registry) -> validasi production build. Optimasi manual cukup untuk V1; script Sharp atau image CDN tidak wajib. Nama lowercase kebab-case, deskriptif, suffix lebar jika ada varian, misalnya `anonymous-hero-desktop-1280.webp`, `anonymous-hero-mobile-768.webp`, `dry-brush-01.svg`, `fluid-wave-01.svg`, `profile-640.webp`, `thumbnail-800.webp`, `dashboard-overview-1280.webp`, `og-home.jpg`. Contoh nama bukan aset yang ada. Media dikelompokkan berdasarkan slug; file public dapat memakai suffix versi agar cache tidak mempertahankan aset lama.

### Lisensi dan status

Catat sumber, pembuat, izin, jenis lisensi, atribusi, status, ukuran aktual dan path. Ilustrasi orisinal/berizin, hindari franchise sebagai identitas; screenshot diperiksa untuk kredensial/data pelanggan/PII, hanya dipublikasikan jika diizinkan. AI-generated art dicatat dan tidak diklaim sebagai karya pemrograman. Logo resmi sesuai izin, foto profil dengan persetujuan pemilik. Template registry bukan bukti ada aset. Jangan publikasi placeholder sebagai karya asli.

| Aset | Prioritas | Status saat persetujuan |
| --- | --- | --- |
| Anonymous Character dan hero desktop/mobile | Tinggi | Belum final |
| Knewave, Plus Jakarta Sans, Inter | Tinggi | Font dipilih, file belum diuji |
| Foto profil | Menengah | Menunggu data |
| Thumbnail dan screenshot studi kasus | Tinggi | Menunggu data |
| Favicon | Tinggi | Belum dibuat |
| Open Graph image | Menengah | Belum dibuat |
| Dry brush, abstract fluid, lunar | Menengah | Belum final |
| Yuji Boku | Opsional | Font dipilih |

### AM-01–AM-14

| ID | Aturan |
| --- | --- |
| AM-01 | Menggunakan Optimized Cinematic Asset System. |
| AM-02 | Mematuhi Silent Midnight dan Design Freeze v2.0. |
| AM-03 | Memisahkan aset artistik, proyek, font, dan antarmuka. |
| AM-04 | Menggunakan WebP sebagai format raster utama. |
| AM-05 | Menggunakan SVG untuk ornamen dan ikon yang sesuai. |
| AM-06 | Menggunakan responsive images. |
| AM-07 | Mengoptimalkan ukuran tanpa mengorbankan kualitas karya. |
| AM-08 | Menghindari lazy loading pada gambar LCP. |
| AM-09 | Menggunakan font lokal jika memungkinkan. |
| AM-10 | Mendokumentasikan sumber dan lisensi aset. |
| AM-11 | Menggunakan naming convention yang konsisten. |
| AM-12 | Tidak memasukkan aset privat ke build publik. |
| AM-13 | Mempertahankan aksesibilitas gambar. |
| AM-14 | Memvalidasi aset sebelum deployment. |

Referensi teknis: [Vite static asset handling](https://vite.dev/guide/assets), [MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), [web.dev optimize LCP](https://web.dev/articles/optimize-lcp), [Google Fonts FAQ](https://developers.google.com/fonts/faq). Verifikasi kompatibilitas, lisensi individual, kualitas aset, ukuran transfer dan production build saat implementasi. [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration) disetujui. [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) disetujui; total budget awal 900 KB. Tahap berikutnya Testing Strategy v2.9.

<a id="asset-registry"></a>

## Asset Registry — template v2.6

### Ringkasan praktis

Catat setiap aset yang digunakan, sumbernya, izin atau lisensinya, dan status verifikasinya. Aset publik harus memiliki izin yang jelas.

Mengikuti [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) dan [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization). Ini inventaris kebutuhan, bukan daftar file yang tersedia atau izin yang sudah diberikan. Isi satu baris untuk setiap file final/varian; aset privat tidak dicatat dengan informasi rahasia dalam repository publik.

| ID kebutuhan | Aset | Prioritas | Status | Sumber/pembuat | Lisensi/izin dan atribusi | Path produksi | Dimensi/weight | KB aktual |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ART-01 | Anonymous Character / hero desktop | Tinggi | Belum final | — | Belum diverifikasi | — | — | — |
| ART-02 | Hero mobile | Tinggi | Belum final | — | Belum diverifikasi | — | — | — |
| ART-03 | Dry brush | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| ART-04 | Abstract fluid | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| ART-05 | Lunar ornament | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| FONT-01 | Knewave | Tinggi | Font dipilih | — | Belum diverifikasi | — | 400 | — |
| FONT-02 | Plus Jakarta Sans | Tinggi | Font dipilih | — | Belum diverifikasi | — | 600–800 | — |
| FONT-03 | Inter | Tinggi | Font dipilih | — | Belum diverifikasi | — | 400–600 | — |
| FONT-04 | Yuji Boku | Opsional | Font dipilih | — | Belum diverifikasi | — | 400 | — |
| PROFILE-01 | Foto profil | Menengah | Menunggu data | — | Belum diverifikasi | — | — | — |
| PROJECT-01 | Thumbnail (per karya) | Tinggi | Menunggu data | — | Belum diverifikasi | — | — | — |
| PROJECT-02 | Screenshot (per karya/varian) | Tinggi | Menunggu data | — | Belum diverifikasi | — | — | — |
| UI-01 | Favicon | Tinggi | Belum dibuat | — | Belum diverifikasi | — | — | — |
| UI-02 | Open Graph image | Menengah | Belum dibuat | — | Belum diverifikasi | — | — | — |

Sebelum status siap publikasi: konfirmasi sumber, izin, privasi, keaslian, kualitas, alt text jika relevan, ukuran, path valid, dan hasil pengujian. Untuk pengukuran payload awal, catat viewport, DPR, kondisi cache/jaringan, tanggal, jumlah byte gambar/font aktual dan pengecualian. Tidak ada ukuran aktual atau izin yang direka.

### Ilustrasi luar angkasa

Ilustrasi planet bercincin dan bulan di `app/features/home/sections/CelestialArt.tsx` dibuat langsung dalam SVG lokal. Ornamen bintang dan rantai terinspirasi dari tiga referensi pemilik. Berkas gambar referensi tidak disertakan. Latar bintang dibuat dengan CSS di `app/styles/base.css` dan aksen bagian di `app/styles/home.css`. Ikon Orbit di navigasi dan footer berasal dari Lucide (ISC, dengan bagian Feather berlisensi MIT, lihat `node_modules/lucide-react/LICENSE`). Ilustrasi bersifat dekoratif dan disembunyikan dari pembaca layar. Komposisi masih menunggu tinjauan pemilik.

Bulan, planet, dan nebula di bagian beranda dibuat dengan CSS lokal di `app/styles/space.css`. Konstelasi di `app/styles/constellation.svg` adalah ilustrasi orisinal yang dimuat sebagai latar dekoratif.
