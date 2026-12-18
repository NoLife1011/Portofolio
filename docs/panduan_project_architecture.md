# Panduan teknis dan arsitektur

- [Project Architecture v2.2](#panduan-project-architecture)
- [Technology Stack v2.1](#panduan-technology-stack)
- [Routing System v2.3](#panduan-routing-system)
- [Contact Integration v2.7](#panduan-contact-integration)
- [Deployment Strategy v3.0](#panduan-deployment-strategy)

<a id="panduan-project-architecture"></a>

## Project Architecture v2.2

### Ringkasan praktis

Gunakan Hybrid Modular di app/ dengan alias ~/. Pisahkan route, komponen, fitur, konten, dan styling sesuai tanggung jawab. Buat struktur bertahap mengikuti milestone.

### Status

Disetujui pemilik bersamaan dengan Routing System v2.3 pada 14 Desember 2026. Melengkapi [Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack) dan [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization), tanpa perubahan desain atau scope. Pola Hybrid Modular Architecture menggabungkan pengelompokan fitur dengan komponen bersama. Struktur ini adalah rancangan, bukan repository yang sudah diimplementasikan.

### Struktur repository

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
├── docs/                   # Panduan inti, termasuk register aset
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

### Tanggung jawab dan dependensi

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

Skema konten, relasi, struktur tambahan serta alur publikasi mengikuti [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture). Tipe pengiriman form spesifik tetap di fitur kontak. Integrasi Formspree, validasi, status dan adapter provider mengikuti [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration); shared UI tetap independen.

Struktur aset lebih rinci, varian gambar publik, penamaan/cache dan registry mengikuti [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management). Draft dan master privat tetap di luar repository publik.

### Styling

`tokens.css` adalah sumber nilai design tokens; integrasikan ke theme variables Tailwind v4. `fonts.css` mengatur font dan fallback, `base.css` styling HTML dasar, `motion.css` keyframes serta reduced motion, `index.css` adalah entry stylesheet. Pertahankan token desain, font, dan aturan MI/CD/LC/TS/CS yang disetujui. Detail pemetaan mengikuti [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation) yang telah disetujui; struktur folder styling tidak berubah.

### Naming dan import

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

### Static-first dan keamanan

Ikuti [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system) untuk daftar rute konkret dan `ssr: false`. Route aman dirender di luar browser. Output standar `build/client/` diverifikasi saat build. API pengiriman form terpisah. Seluruh konten yang masuk source publik, HTML, payload navigasi, bundle atau public/ dapat diakses publik. Jangan memasukkan materi privat atau kredensial; `.env.example` hanya contoh nama variabel, tanpa nilai rahasia. Tambahan konten memerlukan build dan deploy ulang.

### PA-01–PA-14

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

Struktur tes, fixtures terpisah, aturan QA dan release gates mengikuti [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy). Tambahan struktur SEO sesuai [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance): `app/content/site.ts`, `app/lib/seo.ts`, `scripts/generate-seo.ts`, dan sitemap hasil build di `build/client/`. Konfigurasi robots sesuai environment. [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) menetapkan Cloudflare Workers Static Assets, file `_headers` sesuai environment dalam output, dokumen `404.html` dari build/post-build, konfigurasi Wrangler serta workflow CI/CD. File dibuat sesuai kebutuhan. Belum ada inisialisasi repository, instalasi dependensi, konfigurasi alias atau pengujian build. Referensi framework: [React Router v7 routing](https://reactrouter.com/7.13.1/start/framework/routing).

Implementasi mengikuti [Development Roadmap v3.1](panduan_development_roadmap.md); struktur dibuat inkremental mulai M01, bukan semua folder sekaligus.

<a id="panduan-technology-stack"></a>

## Technology Stack v2.1

### Ringkasan praktis

Gunakan React, TypeScript strict, React Router v7 Framework Mode, Vite, dan Tailwind v4. Halaman di-pre-render dengan ssr: false. Gunakan Node 24 LTS, npm, dan lockfile.

### Status dan ruang lingkup

Disetujui pemilik pada 14 Desember 2026. Dokumen melengkapi Design Freeze v2.0, bukan perubahan konsep desain atau scope V1. Prinsip: static-first, component-driven, type-safe. Seluruh aturan desain, personal branding, aksesibilitas, dan kejujuran konten tetap berlaku. Persetujuan stack tidak membuktikan instalasi, kompatibilitas versi paket, build, atau performa website.

### Stack yang disetujui

| Lapisan | Teknologi / pendekatan | Fungsi |
| --- | --- | --- |
| UI | React dan React DOM | Komponen dan interaksi antarmuka |
| Bahasa | TypeScript strict | Type safety dan data terstruktur |
| Build | Vite | Development server dan build melalui tooling React Router |
| Styling | Tailwind CSS v4, @tailwindcss/vite | Utility classes, design tokens, responsivitas |
| Routing | React Router v7 Framework Mode | Route modules, navigasi, metadata dan pre-rendering |
| Rendering | Static pre-rendering | HTML dan data navigasi dihasilkan saat build; tanpa runtime SSR |
| Motion | CSS-first, SVG, Intersection Observer bila dibutuhkan | Midnight Flow Motion |
| Iconography | Lucide React | Ikon outline; logo brand memakai aset yang diizinkan |
| Environment | Node.js 24 LTS | Development, testing dan build |
| Package manager | npm | Dependensi dan lockfile |
| Version control | Git + GitHub | Riwayat perubahan dan repository |
| Backend | Formspree (managed contact service) | Penerimaan submission dan notifikasi; konfigurasi belum dilakukan |
| Database | Tidak diperlukan pada V1 | Konten lokal terstruktur |

Versi paket spesifik dipilih saat inisialisasi dengan mempertimbangkan kompatibilitas, dukungan keamanan dan stabilitas; kunci dependensi dengan package-lock.json dan gunakan npm ci untuk build yang dapat direproduksi. React Router tetap major v7 sesuai persetujuan; jangan memakai generator @latest secara membabi buta bila default berpindah major. Node.js runtime tidak diperlukan untuk menyajikan halaman statis; layanan kontak tertentu dapat memiliki runtime terpisah.

### Rendering dan data

- Gunakan React Router Framework Mode dengan `ssr: false` dan `prerender` yang mencakup beranda serta semua URL studi kasus publik yang valid. Dynamic slug harus didaftarkan secara eksplisit atau dihasilkan dari data karya yang layak publikasi; `prerender: true` saja tidak otomatis mencakup semua slug dinamis.
- Route modules mengikuti konvensi Framework Mode (`app/root.tsx`, `app/routes.ts`); struktur folder dan URL rinci mengikuti [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture) dan [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system). Tidak perlu BrowserRouter tambahan.
- HTML awal dirender saat build, sehingga komponen harus aman untuk rendering di luar browser. Akses `window`, `document`, `localStorage` dan observer hanya pada konteks browser (misalnya efek atau event handler).
- Simpan konten profil, navigasi, skill, perjalanan, proyek dan kontak secara terpisah dari komponen. Semua data yang masuk bundle/HTML/payload publik dianggap publik. Jangan memasukkan rahasia atau materi privat; placeholder development tidak dipublikasikan sebagai fakta.
- Perubahan konten publik memerlukan build dan deploy ulang. Uji akses langsung, refresh, metadata unik, route tidak dikenal dan perilaku 404 sesuai hosting. Target output static hosting adalah `build/client` pada konfigurasi standar Framework Mode; verifikasi hasil build.
- Dengan `ssr: false`, jangan memakai server `action` atau `headers` route module. Form kontak mengirim ke Formspree dengan @formspree/react. Validasi, perlindungan spam, status pengiriman nyata, dan kebijakan data mengikuti [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration). Kredensial rahasia tidak boleh berada di frontend atau file publik, termasuk environment variables berawalan VITE_ yang digunakan oleh kode client.

### Styling dan state

- Terjemahkan token warna, font, radius, grid, spacing dan motion dari dokumen desain; jangan mengubah nilai baseline. Gunakan CSS variables dan pemetaan Tailwind v4 sebagai sumber styling bersama, bukan kode HEX berulang di komponen. Hindari template UI yang mengganti identitas desain.
- Gunakan CSS transitions/keyframes, transform/opacity dan Intersection Observer bila perlu. Hormati reduced motion dan aturan MI-01–MI-14. Efek artistik tidak menunda akses konten.
- Gunakan state lokal React untuk menu, preview dan formulir; useRef/useEffect untuk referensi DOM dan lifecycle sesuai kebutuhan. URL dan navigasi dikelola React Router. Tidak memerlukan global state library pada scope awal.

### Tooling kualitas

| Tool | Fungsi |
| --- | --- |
| ESLint | Linting |
| Prettier | Format kode |
| TypeScript compiler | Type checking (termasuk route types yang dihasilkan framework) |
| Vitest | Unit testing |
| React Testing Library | Component testing |
| Playwright | End-to-end dan responsive testing |
| axe-core | Pemeriksaan aksesibilitas otomatis, dilengkapi manual |
| Lighthouse | Pemeriksaan performa dan SEO |

Strategi pengujian, target coverage logika inti dan quality gates mengikuti [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy). Strategi CI/CD menggunakan GitHub Actions sesuai [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy); konfigurasi workflow konkret ditetapkan saat implementasi. Tooling pengembangan tidak perlu masuk bundle browser.

### Dependency strategy

Core: React, React DOM, React Router, Lucide React. Tooling: Vite, React Router build/dev dan adapter yang dibutuhkan untuk build, Tailwind CSS, TypeScript, lint/format/testing. Ikuti klasifikasi dependencies/devDependencies yang sesuai generator dan kebutuhan build; daftar ini bukan manifest final. Integrasi kontak: @formspree/react saat fitur diimplementasikan. Conditional: validasi tambahan, optimasi aset atau library animasi apabila terbukti diperlukan. Tidak wajib Redux, Zustand, database, authentication, CMS, Docker, microservices, GSAP, Three.js atau WebGL pada V1. Jangan menambah fitur hanya karena sebuah paket tersedia.

### TECH-01–TECH-14

| ID | Aturan |
| --- | --- |
| TECH-01 | React menjadi fondasi antarmuka. |
| TECH-02 | TypeScript menggunakan strict mode. |
| TECH-03 | Vite menjadi build tool. |
| TECH-04 | Tailwind CSS mengikuti design tokens v2.0. |
| TECH-05 | Mengutamakan static pre-rendering. |
| TECH-06 | Menggunakan reusable components. |
| TECH-07 | Memisahkan data, tampilan, dan logika. |
| TECH-08 | Mengutamakan fitur bawaan React dan browser. |
| TECH-09 | Tidak menambah dependency tanpa kebutuhan yang jelas. |
| TECH-10 | Tidak menyimpan kredensial rahasia di frontend. |
| TECH-11 | Menggunakan version control dan lockfile. |
| TECH-12 | Melakukan linting, type checking, testing, dan production build sebelum publikasi. |
| TECH-13 | Mematuhi Design Freeze v2.0. |
| TECH-14 | Menghindari overengineering. |

### Referensi implementasi

- [React Router v7 — routing](https://reactrouter.com/7.13.1/start/framework/routing)
- [React Router v7 — pre-rendering](https://reactrouter.com/7.13.1/how-to/pre-rendering)
- [Tailwind CSS — React Router integration](https://tailwindcss.com/docs/installation/framework-guides/react-router)

Referensi versi 7.13.1 digunakan untuk menjelaskan konvensi major v7, bukan menetapkan versi patch instalasi.

<a id="panduan-routing-system"></a>

## Routing System v2.3

### Ringkasan praktis

Gunakan React Router v7 Framework Mode. Beranda memakai anchor dan studi kasus memakai /karya/:slug. Daftarkan URL karya publik untuk pre-render dan uji akses langsung, refresh, serta HTTP 404.

### Status dan tujuan

Disetujui pemilik bersamaan dengan Project Architecture v2.2 pada 14 Desember 2026. Hybrid Single Page & Case Study Routing: beranda berisi section yang dapat dituju melalui anchor; studi kasus berada pada halaman tersendiri. Mengikuti [Technology Stack](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture](panduan_project_architecture.md#panduan-project-architecture) dan [Design Freeze](panduan_design_finalization.md#panduan-design-finalization). Scope V1 tidak bertambah.

### Struktur URL

| URL | Fungsi |
| --- | --- |
| `/` | Beranda |
| `/#beranda` | Hero |
| `/#tentang` | Profil |
| `/#keahlian` | Keahlian |
| `/#karya` | Galeri karya |
| `/#kontak` | Kontak |
| `/karya/:slug` | Detail/studi kasus |
| `*` | Halaman tidak ditemukan |

Karya Unggulan dan Perjalanan tetap di beranda tanpa menu tambahan. Jika section publik disembunyikan karena tidak memiliki data, jangan tampilkan tautan yang tidak memiliki target. Domain belum dipilih. Hash section bukan rute HTML tersendiri dan tidak masuk sitemap.

### Route configuration

Contoh rancangan `app/routes.ts` (belum dieksekusi):

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("karya/:slug", "routes/project-detail.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
```

`app/root.tsx` menjadi root layout. Tidak perlu BrowserRouter tambahan. Slug unik dan stabil, lowercase, tanda hubung, tanpa spasi; perubahan URL publik perlu redirect sesuai hosting. Slug contoh tidak mewakili karya asli. Parameter yang tidak cocok dengan karya publik harus ditangani sebagai Not Found, termasuk slug salah yang tetap cocok dengan pola dynamic route.

### Static pre-rendering

`react-router.config.ts` rancangan awal:

```ts
import type { Config } from "@react-router/dev/config";
import { publishedProjects } from "./app/content/projects";

export default {
  ssr: false,
  prerender: [
    "/",
    ...publishedProjects.map((project) => `/karya/${project.slug}`),
  ],
} satisfies Config;
```

Daftar `publishedProjects` mengikuti [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture); harus memuat hanya karya asli yang disetujui untuk publikasi. Build menghasilkan HTML dan data navigasi untuk rute konkret, termasuk slug dinamis yang didaftarkan. Jangan mengandalkan `prerender: true` untuk menebak semua slug. Pastikan data dan file yang diimpor aman di lingkungan build (tidak mengakses DOM saat evaluasi modul). Gunakan loader hanya sesuai batasan static pre-rendering, tanpa runtime server actions; form mengirim ke endpoint terpisah. Perubahan konten perlu rebuild/deploy. Draft privat tidak masuk bundle, public/ atau repository publik.

### Navigasi dan scroll

| Interaksi | Perilaku |
| --- | --- |
| Menu / Lihat Karya / Hubungi Saya | Menuju anchor section yang benar, termasuk dari studi kasus |
| Section terlihat | Intersection Observer untuk indikator aktif |
| Project Card / detail | Link menuju `/karya/:slug` valid; halaman detail dimulai dari atas |
| Kembali ke Karya | Link eksplisit `/#karya`, bukan hanya history.back() |
| Back/Forward | Pulihkan posisi scroll yang sesuai |
| Reduced motion | Navigasi langsung tanpa smooth scroll/dekorasi gerak |
| Thumbnail | Mengganti preview lokal, tidak mengganti URL dan tidak autoplay |

Gunakan ScrollRestoration dari React Router, `scroll-margin-top` sesuai tinggi navbar, serta penanganan anchor setelah halaman tersedia. Uji konflik pemulihan scroll dengan hash, akses langsung, reload, dan navigasi keyboard. Fokus harus logis ketika halaman berubah dan menu mobile ditutup; indikator aktif tidak hanya memakai warna. Transisi dekoratif ringan 180–250ms bersifat nonblocking, tanpa preloader, sesuai Motion & Interaction v1.8. Pengguna tidak perlu menunggu animasi.

### 404 dan error

Konsep visual Silent Midnight: pesan Indonesia “Halaman tidak ditemukan”, aksen 404/dekorasi subtil dan link kembali ke beranda. Catch-all menangani rute tak dikenal di navigasi client; detail route juga menangani slug yang tidak valid. Pada akses langsung, static hosting harus mengembalikan HTTP 404 untuk URL yang tidak ada (termasuk slug), bukan fallback SPA 200 untuk semua path. Siapkan dokumen error statis dan aturan hosting sesuai [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy): `404.html`, `not_found_handling: "404-page"`, `html_handling: "drop-trailing-slash"`, tanpa mengasumsikan catch-all React menghasilkan status HTTP sendiri. Uji status HTTP, dokumen error, back/forward dan link kembali. Cloudflare Workers Static Assets telah dipilih; konfigurasi aktual belum diuji; contoh konfigurasi di atas hanya mencakup rute publik valid, belum mencakup artefak 404 khusus.

### SEO

Judul, deskripsi, canonical dan Open Graph unik untuk beranda serta karya publik; sitemap memakai URL konkret yang valid; hash dan error page tidak ditargetkan untuk indexing. Detail implementasi mengikuti [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance). Jangan membuat metadata atau route untuk karya rekaan/draft.

### RS-01–RS-14

| ID | Aturan |
| --- | --- |
| RS-01 | Menggunakan React Router Framework Mode. |
| RS-02 | Menggunakan Hybrid Single Page & Case Study Routing. |
| RS-03 | URL publik menggunakan bahasa Indonesia. |
| RS-04 | Setiap karya memiliki slug unik. |
| RS-05 | Setiap studi kasus publik menggunakan static pre-rendering. |
| RS-06 | Mendukung direct URL dan refresh halaman. |
| RS-07 | Mendukung browser Back dan Forward. |
| RS-08 | Menggunakan scroll restoration. |
| RS-09 | Memiliki indikator navigasi aktif. |
| RS-10 | Menghormati reduced motion dan fokus keyboard. |
| RS-11 | Menangani URL dan slug tidak valid. |
| RS-12 | Tidak memublikasikan route untuk karya fiktif atau draft. |
| RS-13 | Menghindari route tambahan di luar scope V1. |
| RS-14 | Mematuhi Design Freeze v2.0. |

Belum diuji melalui instalasi, build, browser, atau hosting. Referensi: [React Router v7 routing](https://reactrouter.com/7.13.1/start/framework/routing), [pre-rendering](https://reactrouter.com/7.13.1/how-to/pre-rendering), [ScrollRestoration](https://reactrouter.com/7.13.1/api/components/ScrollRestoration). Versi referensi bukan penetapan versi patch.

<a id="panduan-contact-integration"></a>

## Contact Integration v2.7

### Ringkasan praktis

Gunakan Formspree untuk menerima pesan. Validasi input, cegah pengiriman ganda, dan tampilkan status sesuai respons layanan. Verifikasi penerimaan pesan dan email masuk. Simpan rahasia di luar frontend.

### Status dan arah

Disetujui pemilik pada 14 Desember 2026. **Managed Contact Integration** dengan Formspree sebagai provider awal, `@formspree/react` sebagai library integrasi yang ditambahkan ketika fitur dibangun. Tetap static-first: tidak membutuhkan database, autentikasi pengunjung atau runtime server React Router. Resend + serverless merupakan alternatif jika kebutuhan/kemampuan provider berubah; pergantian harus dibahas. Design Freeze v2.0 tidak berubah. Tidak ada akun, endpoint, kredensial, email penerima, instalasi atau hasil uji aktual dalam paket ini.

### Alur dan konfigurasi

Pengunjung -> ContactForm -> validasi client -> HTTPS -> Formspree (Workflow validation dan spam protection) -> submission diterima -> notifikasi inbox pemilik. Keberhasilan penerimaan submission tidak membuktikan notifikasi masuk inbox atau dibaca. Uji keduanya secara terpisah. Mulai dari free tier bila memadai; periksa kembali kuota, kebijakan retensi, dan kemampuan paket saat konfigurasi. Workflow validasi tersedia pada semua paket menurut [dokumentasi Workflow](https://help.formspree.io/articles/building-your-form/getting-started-with-workflow/). Jangan mengandalkan asumsi kuota atau penyimpanan data; pantau dashboard dan notifikasi, khususnya batas paket. EmailJS dan Resend tidak diinstal sebagai dependensi tambahan.

```text
app/
  features/contact/
    components/ContactForm.tsx
    contact.service.ts
    contact.validation.ts
    contact.types.ts
  content/contact.ts
  content/messages.ts
  components/ui/Button.tsx
  components/ui/Input.tsx
  components/ui/Textarea.tsx
  components/ui/Alert.tsx
```

UI primitives independen dari provider. Integrasi provider dan normalisasi status di lapisan fitur kontak (service atau hook adapter bila dibutuhkan); `useForm` hanya dipanggil sebagai hook React, bukan dari fungsi biasa. Validasi dapat diuji tanpa jaringan. Gunakan teks UI Indonesia dari messages.ts. Saluran kontak publik terpisah dari payload pengunjung. Hanya tampilkan email/sosial asli yang diizinkan. Pasang `@formspree/react` dan kunci versi melalui lockfile saat implementasi; belum ada instalasi.

`.env.example`:

```env
VITE_FORMSPREE_FORM_ID=
```

Gunakan `import.meta.env.VITE_FORMSPREE_FORM_ID` pada kode client. Form ID adalah identifier publik, bukan rahasia. Jangan pernah menempatkan API key administratif, password email atau token rahasia di variabel VITE_, repository, HTML, atau bundle. Konfigurasi kosong -> unavailable; jangan mengirim ke endpoint contoh. Verifikasi build dan konfigurasi environment production.

### Data, validasi dan status

```ts
export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
export type ContactStatus =
  | "idle" | "invalid" | "submitting" | "success"
  | "error" | "unavailable";
export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;
```

| Field | Validasi client dan aturan server yang perlu dikonfigurasi |
| --- | --- |
| name | Wajib, trim, 2–100 karakter |
| email | Wajib, trim, format email valid, maksimum 254 karakter |
| message | Wajib, trim, 10–3000 karakter, teks biasa |
| attachment | Tidak didukung V1 |

Aturan Workflow harus sesuai nama field. Uji pembatasan di provider dengan request yang melewati client; pastikan batas panjang dan kelengkapan benar-benar ditegakkan atau selesaikan kekurangan sebelum publikasi. Validasi format bukan verifikasi kepemilikan email. Jangan merender pesan sebagai HTML. Tidak perlu mengumpulkan nomor telepon atau alamat.

| Keadaan | Perilaku |
| --- | --- |
| Idle | Label jelas, input dapat digunakan, konfigurasi tersedia |
| Invalid | Pesan field dalam bahasa Indonesia; fokus ke field invalid; `aria-invalid` dan `aria-describedby` |
| Submitting | Lock submit terhadap klik cepat, status mengirim, cegah pengiriman bersamaan |
| Success | Hanya setelah provider mengonfirmasi penerimaan; konfirmasi di UI, reset input setelah berhasil |
| Error | Pertahankan input; bedakan validasi server, rate limit, penolakan dan jaringan; jika status tidak pasti, jangan mengklaim pesan gagal diterima atau melakukan retry otomatis |
| Unavailable | Pengiriman dinonaktifkan bila konfigurasi kosong atau layanan tidak tersedia; tampilkan saluran alternatif yang valid jika ada |

Alur: idle -> validasi -> invalid atau submitting -> success/error -> idle atau retry manual. Jangan menghilangkan input ketika error. Retry manual pada kegagalan yang tidak pasti dapat menduplikasi pesan; jelaskan kepada pengunjung. Penguncian client bukan jaminan exactly-once. Status asinkron diumumkan dengan live region yang sesuai; focus-visible tidak ditunda, target sentuh dan reduced motion mengikuti panduan komponen/motion. Form Nama, Email, Pesan mengikuti desain v2.0; preview sebelumnya hanya simulasi state.

### Security, spam dan privasi

- Gunakan HTTPS; server-side validation melalui Workflow; honeypot `_gotcha` yang tidak mengganggu pengguna atau fokus keyboard; fitur spam provider dan CAPTCHA bila perlu. Uji kombinasi SDK, honeypot dan aturan provider.
- Restriksi domain setelah domain resmi tersedia, jika fitur sesuai paket. Referrer dapat hilang/dipalsukan; restriksi bukan satu-satunya kontrol. Uji preview dan browser dengan kebijakan privasi ketat. Tidak ada kredensial rahasia di client. Jangan menambah CAPTCHA berat tanpa kebutuhan; pastikan alternatif aksesibel.
- Pantau kuota/rate limit, dashboard dan notifikasi. Jika provider menerima submission tetapi tidak mengirim notifikasi (mis. batas paket), status UI tidak menjamin inbox; periksa dashboard. Jangan melakukan retry otomatis dari client.
- Konfigurasi penerima asli terkonfirmasi, subject `Pesan Baru — Portfolio Farrel R P` jika didukung, dan Reply-To melalui field `email` sesuai konfigurasi provider. Autoresponse bukan kebutuhan V1. Uji inbox/spam folder, reply-to dan proses balas tanpa spoofing.
- Data minimal nama, email, pesan untuk menanggapi komunikasi. Tidak menyimpan isi pesan ke localStorage, analytics, console atau repository. Tidak mengirim payload ke telemetry. Provider dapat menyimpan/memproses data; jangan mengklaim tidak ada penyimpanan eksternal. Tentukan kebijakan retensi, akses, penghapusan, pemroses eksternal, dan pemberitahuan privasi sebelum publikasi; akses dashboard untuk rentang waktu tertentu bukan bukti penghapusan data. Gunakan pemberitahuan dekat form dan saluran kontak yang telah dikonfirmasi. Jangan menyertakan data rahasia dalam pesan.

### QA template (belum dilaksanakan)

1. Input kosong, format email dan batas panjang/whitespace pada client dan server.
2. Submission valid melalui HTTPS pada deployment uji.
3. Notifikasi benar-benar diterima dan dapat dibalas dengan Reply-To tepat.
4. Pencegahan double submission, sukses/reset, kegagalan menjaga isi input, offline/timeout dan rate limit.
5. Spam protection, konfigurasi domain dan CAPTCHA (jika aktif) tanpa menghalangi pengguna sah.
6. Keyboard, label, error announcement, focus, reduced motion, dan responsivitas.
7. Konfigurasi kosong, fallback kontak, tidak ada secret atau payload pengunjung di bundle/log.
8. Pemberitahuan privasi, akses data, retensi dan izin publikasi saluran kontak diperiksa.

Checklist interaktif terdahulu diisi sebagai template/rencana, bukan laporan hasil pengujian. Pengujian unit/component/e2e memakai mock/provider adapter untuk jalur biasa; lakukan uji nyata terpisah dengan akun dan data uji yang diizinkan, bukan spam atau pengiriman berulang di CI. Belum ada bukti tes aktual.

### CI-01–CI-14

| ID | Aturan |
| --- | --- |
| CI-01 | Menggunakan Managed Contact Integration. |
| CI-02 | Formspree menjadi provider awal. |
| CI-03 | Mempertahankan static-first architecture. |
| CI-04 | Memisahkan UI, validasi, dan integrasi provider. |
| CI-05 | Melakukan validasi client dan server. |
| CI-06 | Tidak menyimpan kredensial rahasia pada frontend. |
| CI-07 | Menggunakan spam protection. |
| CI-08 | Mencegah pengiriman ganda. |
| CI-09 | Menyediakan status loading, success, dan error. |
| CI-10 | Tidak menampilkan keberhasilan palsu. |
| CI-11 | Meminimalkan pengumpulan data pribadi. |
| CI-12 | Mendukung keyboard dan aksesibilitas formulir. |
| CI-13 | Menguji pengiriman sebelum publikasi. |
| CI-14 | Mematuhi Design Freeze v2.0. |

### Acuan dan pekerjaan terbuka

[Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture), [Component Design](panduan_design_finalization.md#panduan-component-design), [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation). Referensi provider: [Formspree React](https://formspree.io/react/), [Formspree Docs](https://help.formspree.io/), [Vite environment variables](https://vite.dev/guide/env-and-mode). Form ID, email penerima, tautan alternatif, paket aktual, privacy notice, retensi, spam configuration, integrasi dan verifikasi inbox belum selesai. [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) disetujui; resource pihak ketiga yang dimuat awal dihitung dalam budget. [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) disetujui: mock test terpisah dari live provider/inbox test; belum ada hasil aktual. [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui. Gunakan form uji di preview dan form resmi di production; rollback hosting tidak otomatis mengubah konfigurasi Formspree. Domain, akun, dan pengujian aktual masih diperlukan.

<a id="panduan-deployment-strategy"></a>

## Deployment Strategy v3.0

Catatan lingkup 17 Desember 2026: publikasi dihapus dari roadmap aktif atas arahan pemilik. Panduan ini dipertahankan sebagai referensi untuk kemungkinan pekerjaan setelah Tahap 7B dan bukan izin menjalankan deployment. Tunggu arahan baru pemilik.

### Ringkasan praktis

Hosting yang disetujui adalah Cloudflare Workers Static Assets dengan GitHub Actions. Verifikasi preview, routing, HTTP 404, cache, dan keamanan. Release produksi memerlukan persetujuan pemilik dan prosedur rollback.

### Status dan batas persetujuan

Disetujui pemilik pada 14 Desember 2026: **Static-first & Quality-gated Deployment**. Cloudflare Workers Static Assets (assets-only) menjadi hosting awal; Wrangler dan GitHub Actions menjadi tooling deployment; GitHub Flow, local/preview/production, persetujuan manual, HTTPS, HTTP 404, caching, versioning, rollback dan smoke test mengikuti DEP-01–DEP-14. Seluruh 10 poin pada checklist kesiapan disetujui sebagai kriteria, bukan bukti deployment atau hasil QA. Simulasi rollback bukan deployment nyata. Design Freeze v2.0, seluruh token, scope V1, static pre-rendering, provider Formspree, performance budget dan target QA tidak berubah.

Cloudflare dipilih atas Vercel dan Netlify karena sesuai dengan penyajian statis melalui CDN tanpa runtime aplikasi. Berdasarkan dokumentasi layanan saat pembahasan, request aset statis tidak dikenakan biaya; domain, layanan tambahan, penggunaan nonstatis, dan perubahan paket dapat menimbulkan biaya. Verifikasi kembali batas dan ketentuan ketika akun disiapkan. Tidak ada pembelian domain, pembuatan akun, atau deployment pada pembaruan ini.

### Arsitektur dan environment

Source lokal -> GitHub -> CI/test/build -> preview -> persetujuan release -> Cloudflare Workers Static Assets -> domain HTTPS. Formspree menangani submission terpisah. Tidak ada backend aplikasi baru, database, atau VPS.

| Environment | Konten dan akses | Kontak | Indexing |
| --- | --- | --- | --- |
| Development | Lokal; fixture terpisah | Mock | Tidak publik |
| Preview/staging | Worker terpisah; hanya data aman, akses terkontrol jika diperlukan | Form uji | noindex; bukan kontrol kerahasiaan |
| Production | Konten publik terkonfirmasi; domain canonical | Form resmi | Diizinkan |

Gunakan Access atau autentikasi lain jika perlu membatasi preview. Jangan menaruh rahasia di artefak apa pun. Fixture sintetis untuk QA terisolasi, tidak disertakan dalam build produksi. noindex preview melalui X-Robots-Tag dan/atau meta robots; jangan mengandalkan robots.txt untuk menyembunyikan data. Jangan biarkan alternatif workers.dev terindeks sebagai duplikat produksi; nonaktifkan URL alternatif jika tidak dibutuhkan, atau gunakan redirect/noindex yang diuji. Canonical, sitemap, robots, contact form ID dan header harus sesuai environment. Tidak ada domain final: farrelrp.com, farrelrp.dev (favorit rekomendasi), dan farrelrp.id hanya kandidat; harga/ketersediaan belum diperiksa. Domain resmi tidak dipilih melalui persetujuan strategi ini.

### Git dan release

GitHub Flow: `main` stabil; `feature/*`, `fix/*`, `docs/*`, `hotfix/*` untuk perubahan; pull request, review, CI, merge. Conventional Commits (misalnya `feat: implement project showcase`). Main tidak otomatis dipublikasikan. Gunakan satu pengendali deployment: GitHub Actions; nonaktifkan auto-deploy yang dapat melewati gate.

Rencana workflow:

```text
.github/workflows/
  ci.yml
  deploy-preview.yml
  deploy-production.yml
wrangler.jsonc
```

CI: npm ci -> lint/format/typegen/typecheck -> unit/component/integration dan coverage -> validasi konten + production build -> E2E/responsive/visual/axe -> Lighthouse dan resource budget -> deploy preview -> review visual, accessibility, live contact dan HTTP -> persetujuan release pemilik -> deploy production -> smoke test. Ikuti [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy), termasuk 24 test cases, coverage logika inti >=80% setiap metrik dan tidak ada bug Critical/High. Tidak boleh melompati gate karena merge berhasil.

Produksi menggunakan workflow_dispatch yang hanya menerima commit/ref terverifikasi. Batasi ref/branch dan hak akses workflow, verifikasi commit SHA, status gate, bukti review, konfigurasi, dan artefak sebelum menjalankan deploy. Gunakan GitHub environment protection/required reviewer apabila plan dan visibilitas repo mendukung; apabila tidak, dokumentasikan persetujuan pemilik dan validasi ref secara eksplisit di workflow. Hindari credential exposure pada PR tidak tepercaya; secrets hanya pada job deployment yang sah. Serialisasi deployment produksi agar release tidak saling menimpa. Simpan build yang disetujui atau hasil rebuild yang divalidasi ulang bila environment berubah; jangan mengasumsikan hasil preview identik dengan production. Formspree produksi diuji dengan submission terkontrol dan inbox yang diizinkan sebelum release final, kemudian smoke test setelah deployment.

### Build dan routing statis

Target `build/client/` dari React Router Framework Mode, `ssr: false`, pre-render URL konkret. Pertahankan semua file data navigasi dan aset hasil framework; tidak perlu server runtime. `404.html` harus benar-benar dibuat saat build/post-build dan berfungsi mandiri pada akses langsung (tautan kembali, metadata error, referensi aset absolut atau sesuai origin). Jangan mengandalkan catch-all UI untuk menentukan HTTP status. Konfigurasi ilustratif, belum diuji:

```jsonc
{
  "name": "farrel-portfolio",
  "compatibility_date": "2026-12-14",
  "assets": {
    "directory": "./build/client",
    "not_found_handling": "404-page",
    "html_handling": "drop-trailing-slash"
  }
}
```

Nama Worker, tanggal kompatibilitas dan path aktual diverifikasi saat inisialisasi. Preview punya Worker dan konfigurasi sendiri; pastikan konfigurasi yang dirujuk Wrangler memuat directory hasil build yang tepat. Gunakan `wrangler deploy` melalui CI hanya setelah gate. Daftarkan custom domain dan HTTPS saat zona DNS tersedia; verifikasi redirect dan sertifikat.

| Request | Ekspektasi |
| --- | --- |
| `/` | 200 beranda |
| `/karya/[slug-publik]` | 200, HTML unik |
| `/karya/[slug-publik]/` | Redirect canonical tanpa trailing slash |
| `/karya/[slug-invalid]`, path tidak ada | 404; dokumen error |
| `/sitemap.xml`, `/robots.txt` | 200, tipe konten benar |
| Aset hilang | 404, bukan HTML beranda 200 |

Uji direct access, refresh, client navigation, browser back/forward, tanpa JS untuk konten utama, HTTP status, URL canonical, link internal, file navigasi/data, aset dan hash section. Jangan pasang wildcard SPA fallback 200. Output dan konfigurasi belum diverifikasi. Lihat [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system).

### Cache dan security headers

HTML, sitemap, robots dan gambar tanpa versi: revalidation. File fingerprinted JS/CSS/aset: cache jangka panjang immutable; font berversi dapat di-cache panjang. Jangan membuat URL yang isinya bisa berubah immutable. `_headers` disalin ke root artefak statis dengan konfigurasi sesuai environment. Contoh:

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY

/assets/*
  Cache-Control: public, max-age=31556952, immutable
```

Contoh `/assets/*` hanya berlaku apabila semua file pada path itu fingerprinted; periksa manifest. Jangan menggandakan directive Cache-Control yang bertentangan; bila memakai aturan umum dan khusus, lepaskan nilai lama sebelum menambah nilai baru. Uji header aktual, HSTS setelah HTTPS stabil, dan CSP secara bertahap agar tidak memblokir React hydration, JSON-LD, Formspree, CAPTCHA dan kebutuhan valid lain. CSP final belum ditetapkan. Periksa cache lama/versi campuran pada deployment dan rollback: HTML dari versi lama dapat merujuk hash yang tidak tersedia; simpan artefak rilis dan rencanakan retensi aset lama atau strategi pemulihan yang teruji, bukan menganggap CDN menyelesaikan version skew otomatis. [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) tetap normatif.

### Konfigurasi dan kredensial

| Variabel | Kategori |
| --- | --- |
| VITE_SITE_URL | URL publik sesuai environment |
| VITE_FORMSPREE_FORM_ID | Identifier publik, form uji/produksi berbeda |
| CLOUDFLARE_ACCOUNT_ID | Konfigurasi CI |
| CLOUDFLARE_API_TOKEN | Rahasia CI, hak minimum deployment |

`.env.example` hanya menyimpan nama variabel tanpa nilai rahasia. Jangan menaruh token deployment dalam VITE_ atau repository. Batasi permissions job dan environment, lindungi secret pada PR, gunakan action/dependency yang ditinjau. Domain restriction Formspree mengikuti origin aktual dan harus diuji.

### Versioning dan recovery

Versi dokumentasi v3.0 bukan versi website. Rilis website awal v1.0.0, bug fix v1.0.1, minor v1.1.0, major v2.0.0. Catat Git tag, commit SHA, changelog, hasil QA, konfigurasi publik (tanpa secret), artefak/build checksum, deployment ID dan tanggal. Simpan artefak last-known-good secara aman.

Rollback: hentikan release bermasalah, identifikasi versi stabil, gunakan Wrangler rollback atau dashboard jika versi masih tersedia, uji smoke setelah rollback dan dokumentasikan insiden. Jika versi tidak tersedia, deploy kembali artefak stabil yang telah diverifikasi. Perubahan DNS, provider kontak dan konfigurasi eksternal harus ditinjau terpisah; tidak otomatis kembali bersama versi Worker. Buat hotfix dan jalankan gate sebelum release ulang. Versi campuran dapat terjadi saat propagasi atau tab lama masih terbuka. Jangan menjanjikan pemulihan seketika.

Monitoring V1: HTTPS/availability, status CI/deployment, HTTP route dan 404, Search Console, PSI/Lighthouse, Formspree dashboard + inbox, dependensi dan secret. Analytics/monitoring berbayar bukan syarat awal. Tidak ada monitoring aktif saat ini.

### Checklist kesiapan deployment (template)

Persetujuan pemilik 10/10 berarti menerima kriteria di bawah. Status seluruh pemeriksaan aktual: belum dijalankan. Catat tanggal, environment, commit, hasil dan bukti pada saat QA/release.

- [ ] Seluruh quality gates v2.9 terpenuhi.
- [ ] Production build dan commit terverifikasi.
- [ ] Domain, DNS dan HTTPS dikonfigurasi.
- [ ] Canonical, sitemap dan robots.txt benar.
- [ ] Preview tidak ditargetkan untuk indexing.
- [ ] HTTP 404 dan direct URL teruji.
- [ ] Formspree production dan email terverifikasi.
- [ ] Caching dan security headers diperiksa.
- [ ] Tidak ada fixture, data privat atau secret.
- [ ] Rollback dan smoke test disiapkan.

### DEP-01–DEP-14

| ID | Aturan |
| --- | --- |
| DEP-01 | Menggunakan Static-first & Quality-gated Deployment. |
| DEP-02 | Cloudflare Workers Static Assets menjadi hosting awal. |
| DEP-03 | Menggunakan GitHub Actions sebagai CI/CD. |
| DEP-04 | Memisahkan development, preview dan production. |
| DEP-05 | Memenuhi quality gates sebelum publikasi. |
| DEP-06 | Menggunakan HTTPS dan canonical domain. |
| DEP-07 | Menangani HTTP 404 secara benar. |
| DEP-08 | Mencegah indexing preview. |
| DEP-09 | Melindungi deployment credentials. |
| DEP-10 | Menggunakan caching yang sesuai. |
| DEP-11 | Menerapkan versioning dan changelog. |
| DEP-12 | Menyiapkan prosedur rollback. |
| DEP-13 | Melakukan smoke test setelah deployment. |
| DEP-14 | Mematuhi Design Freeze v2.0. |

### Rujukan dan pekerjaan terbuka

[Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration), [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance), [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy), [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization).

Referensi implementasi: [Cloudflare Static Assets](https://developers.cloudflare.com/workers/static-assets/), [SSG dan 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/), [Headers](https://developers.cloudflare.com/workers/static-assets/headers/), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/), [Version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/), [GitHub environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments).

Klarifikasi operasional mengenai pembatasan ref deployment, versi aset lama, noindex origin alternatif, cache, artefak release, dan pengujian status HTTP ditambahkan untuk mendukung strategi yang disetujui; bukan bukti implementasi atau perubahan scope. Akun, domain, konfigurasi CI/CD, credential, asset final, data asli, build dan QA belum tersedia pada baseline. [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui (11/11 tahap perencanaan teknis); lingkup aktif kini berakhir di Tahap 7B. Deployment produksi berada di luar lingkup tersebut dan memerlukan arahan serta persetujuan baru pemilik.
