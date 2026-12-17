# Project Architecture v2.2

## Ringkasan praktis

Gunakan Hybrid Modular di app/ dengan alias ~/. Pisahkan route, komponen, fitur, konten, dan styling sesuai tanggung jawab. Buat struktur bertahap mengikuti milestone.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status

Disetujui pemilik bersamaan dengan Routing System v2.3 pada 14 Desember 2026. Melengkapi [Technology Stack v2.1](panduan_technology_stack.md) dan [Design Freeze v2.0](panduan_design_finalization.md), tanpa perubahan desain atau scope. Pola Hybrid Modular Architecture menggabungkan pengelompokan fitur dengan komponen bersama. Struktur ini adalah rancangan, bukan repository yang sudah diimplementasikan.

## Struktur repository

```text
portfolio/
├── app/
│   ├── root.tsx
│   ├── routes.ts
│   ├── routes/
│   │   ├── home.tsx
│   │   ├── project-detail.tsx
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── ui/             # Button, Card, Input, Textarea, IconButton, Alert, Tag
│   │   ├── layout/         # Navbar, Footer, Container, Section, BentoGrid, SectionHeading
│   │   └── decorative/     # BrushAccent, LunarOrnament, AbstractFluid, JapaneseAccent, AnonymousIllustration
│   ├── features/
│   │   ├── home/
│   │   │   ├── HomePage.tsx
│   │   │   └── sections/   # Hero, Featured, About, Skills, Journey, Projects, Contact (Section.tsx)
│   │   ├── projects/
│   │   │   └── components/ # ProjectCard, ProjectShowcase, ProjectThumbnail, ProjectDetail
│   │   └── contact/
│   │       ├── components/ # ContactForm
│   │       ├── contact.service.ts
│   │       ├── contact.validation.ts
│   │       └── contact.types.ts
│   ├── content/            # profile.ts, projects.ts, skills.ts, journey.ts, navigation.ts, contact.ts, messages.ts
│   ├── hooks/              # useReducedMotion.ts, useIntersectionObserver.ts (jika diperlukan)
│   ├── lib/                # content.ts, seo.ts, format.ts
│   ├── types/              # project.ts, profile.ts, skill.ts, journey.ts, navigation.ts, contact.ts
│   ├── styles/             # index.css, tokens.css, fonts.css, motion.css, base.css
│   └── assets/             # illustrations/, decorations/, images/
├── public/                 # media/projects/[project-slug]/, fonts/, favicon.svg, robots.txt, og/
├── docs/                   # Paket dokumentasi, termasuk asset_registry.md
├── tests/                  # unit/, components/, integration/, e2e/, accessibility/, visual/, fixtures/, setup.ts
├── .github/workflows/     # ci.yml, deploy-preview.yml, deploy-production.yml
├── wrangler.jsonc         # contoh konfigurasi assets-only; environment terpisah
├── .env.example
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── react-router.config.ts
├── vite.config.ts
├── tsconfig.json
├── eslint.config.js
├── vitest.config.ts
└── playwright.config.ts
```

Buat file sesuai kebutuhan implementasi, bukan semua folder kosong. File konfigurasi spesifik mengikuti versi tooling yang terpasang. SkillCard dan TimelineItem tetap termasuk komponen yang disetujui pada Component Design; tempatkan di fitur yang memakai atau pindahkan ke komponen bersama jika benar-benar reusable. README repository menjelaskan cara menjalankan dan membangun proyek; README dalam docs/ adalah indeks panduan.

## Tanggung jawab dan dependensi

| Direktori | Tanggung jawab |
| --- | --- |
| routes | Konfigurasi route, loader bila sesuai static mode, metadata, error boundary dan penyusunan halaman |
| components/ui | UI primitives yang tidak mengetahui domain proyek |
| components/layout | Struktur bersama, termasuk navigasi dan container |
| components/decorative | Ornamen terisolasi, dapat disederhanakan tanpa mengganggu fungsi |
| features | Komponen dan logika fitur home, projects, contact |
| content | Konten publik terstruktur; bukan tempat rahasia/draft privat |
| hooks | Logika React reusable |
| lib | Fungsi utilitas independen |
| types | Tipe yang dipakai lintas modul; tipe spesifik tetap di fitur |
| styles | Token dan styling global |
| assets | Aset yang diproses build tool |
| public | File statis yang dapat diakses publik tanpa transformasi build |
| docs, tests | Dokumentasi dan pengujian |

Arah dependensi: routes -> features -> shared components dan data/logika; komponen bersama menggunakan styling dan utilitas; data menggunakan tipe, bukan komponen. Shared UI tidak mengimpor fitur atau route. Home boleh menyusun komponen projects/contact melalui antarmuka yang jelas tanpa membuat dependensi balik. Hindari circular dependencies, abstraksi prematur dan barrel export yang tidak diperlukan. State interaksi bersifat lokal sebagaimana stack v2.1.

Skema konten, relasi, struktur tambahan serta alur publikasi mengikuti [Data & Content Architecture v2.4](panduan_data_content_architecture.md). Tipe pengiriman form spesifik tetap di fitur kontak. Integrasi Formspree, validasi, status dan adapter provider mengikuti [Contact Integration v2.7](panduan_contact_integration.md); shared UI tetap independen.

Struktur aset lebih rinci, varian gambar publik, penamaan/cache dan registry mengikuti [Asset Management v2.6](panduan_asset_management.md). Draft dan master privat tetap di luar repository publik.

## Styling

`tokens.css` adalah sumber nilai design tokens; integrasikan ke theme variables Tailwind v4. `fonts.css` mengatur font dan fallback, `base.css` styling HTML dasar, `motion.css` keyframes serta reduced motion, `index.css` adalah entry stylesheet. Pertahankan token desain, font, dan aturan MI/CD/LC/TS/CS yang disetujui. Detail pemetaan mengikuti [Design System Implementation v2.5](panduan_design_system_implementation.md) yang telah disetujui; struktur folder styling tidak berubah.

## Naming dan import

| Jenis | Konvensi | Contoh |
| --- | --- | --- |
| Component/section | PascalCase | ProjectCard.tsx, HeroSection.tsx |
| Hook | camelCase berawalan use | useReducedMotion.ts |
| Route | kebab-case | project-detail.tsx |
| Utility | camelCase/nama domain | format.ts |
| Service | domain.suffix | contact.service.ts |
| Tipe | lowercase | project.ts |
| CSS/aset | kebab-case | motion.css, anonymous-character.webp |
| Unit test | nama file + .test | contact.validation.test.ts |
| E2E | nama fitur + .spec | navigation.spec.ts |

Nama source code berbahasa Inggris; bahasa UI tetap Indonesia. Alias `~/` menunjuk `app/` dan harus konsisten di TypeScript, Vite dan test runner. Contoh: `import { publishedProjects } from "~/content/projects"`. Bentuk export ditetapkan konsisten saat implementasi.

## Static-first dan keamanan

Ikuti [Routing System v2.3](panduan_routing_system.md) untuk daftar rute konkret dan `ssr: false`. Route aman dirender di luar browser. Output standar `build/client/` diverifikasi saat build. API pengiriman form terpisah. Seluruh konten yang masuk source publik, HTML, payload navigasi, bundle atau public/ dapat diakses publik. Jangan memasukkan materi privat atau kredensial; `.env.example` hanya contoh nama variabel, tanpa nilai rahasia. Tambahan konten memerlukan build dan deploy ulang.

## PA-01–PA-14

| ID | Aturan |
| --- | --- |
| PA-01 | Menggunakan Hybrid Modular Architecture. |
| PA-02 | Mengikuti konvensi React Router Framework Mode. |
| PA-03 | Route modules fokus pada tanggung jawab routing. |
| PA-04 | Memisahkan komponen bersama dari fitur spesifik. |
| PA-05 | Memisahkan konten dari tampilan. |
| PA-06 | Menggunakan TypeScript strict. |
| PA-07 | Mengikuti file naming convention. |
| PA-08 | Menghindari circular dependencies. |
| PA-09 | Menggunakan design tokens sebagai sumber styling. |
| PA-10 | Menjaga komponen dekoratif tetap independen. |
| PA-11 | Tidak menyimpan rahasia di source code publik. |
| PA-12 | Membuat folder dan abstraksi sesuai kebutuhan nyata. |
| PA-13 | Mendukung static pre-rendering dan pengujian. |
| PA-14 | Mematuhi Design Freeze v2.0. |

Struktur tes, fixtures terpisah, aturan QA dan release gates mengikuti [Testing Strategy v2.9](panduan_testing_strategy.md). Tambahan struktur SEO sesuai [SEO & Performance v2.8](panduan_seo_performance.md): `app/content/site.ts`, `app/lib/seo.ts`, `scripts/generate-seo.ts`, dan sitemap hasil build di `build/client/`. Konfigurasi robots sesuai environment. [Deployment Strategy v3.0](panduan_deployment_strategy.md) menetapkan Cloudflare Workers Static Assets, file `_headers` sesuai environment dalam output, dokumen `404.html` dari build/post-build, konfigurasi Wrangler serta workflow CI/CD. File dibuat sesuai kebutuhan. Belum ada inisialisasi repository, instalasi dependensi, konfigurasi alias atau pengujian build. Referensi framework: [React Router v7 routing](https://reactrouter.com/7.13.1/start/framework/routing).

Implementasi mengikuti [Development Roadmap v3.1](panduan_development_roadmap.md); struktur dibuat inkremental mulai M01, bukan semua folder sekaligus.
