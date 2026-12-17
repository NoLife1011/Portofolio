# Technology Stack v2.1

## Ringkasan praktis

Gunakan React, TypeScript strict, React Router v7 Framework Mode, Vite, dan Tailwind v4. Halaman di-pre-render dengan ssr: false. Gunakan Node 24 LTS, npm, dan lockfile.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui pemilik pada 14 Desember 2026. Dokumen melengkapi Design Freeze v2.0, bukan perubahan konsep desain atau scope V1. Prinsip: static-first, component-driven, type-safe. Seluruh aturan desain, personal branding, aksesibilitas, dan kejujuran konten tetap berlaku. Persetujuan stack tidak membuktikan instalasi, kompatibilitas versi paket, build, atau performa website.

## Stack yang disetujui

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

## Rendering dan data

- Gunakan React Router Framework Mode dengan `ssr: false` dan `prerender` yang mencakup beranda serta semua URL studi kasus publik yang valid. Dynamic slug harus didaftarkan secara eksplisit atau dihasilkan dari data karya yang layak publikasi; `prerender: true` saja tidak otomatis mencakup semua slug dinamis.
- Route modules mengikuti konvensi Framework Mode (`app/root.tsx`, `app/routes.ts`); struktur folder dan URL rinci mengikuti [Project Architecture v2.2](panduan_project_architecture.md) dan [Routing System v2.3](panduan_routing_system.md). Tidak perlu BrowserRouter tambahan.
- HTML awal dirender saat build, sehingga komponen harus aman untuk rendering di luar browser. Akses `window`, `document`, `localStorage` dan observer hanya pada konteks browser (misalnya efek atau event handler).
- Simpan konten profil, navigasi, skill, perjalanan, proyek dan kontak secara terpisah dari komponen. Semua data yang masuk bundle/HTML/payload publik dianggap publik. Jangan memasukkan rahasia atau materi privat; placeholder development tidak dipublikasikan sebagai fakta.
- Perubahan konten publik memerlukan build dan deploy ulang. Uji akses langsung, refresh, metadata unik, route tidak dikenal dan perilaku 404 sesuai hosting. Target output static hosting adalah `build/client` pada konfigurasi standar Framework Mode; verifikasi hasil build.
- Dengan `ssr: false`, jangan memakai server `action` atau `headers` route module. Form kontak mengirim ke Formspree dengan @formspree/react. Validasi, perlindungan spam, status pengiriman nyata, dan kebijakan data mengikuti [Contact Integration v2.7](panduan_contact_integration.md). Kredensial rahasia tidak boleh berada di frontend atau file publik, termasuk environment variables berawalan VITE_ yang digunakan oleh kode client.

## Styling dan state

- Terjemahkan token warna, font, radius, grid, spacing dan motion dari dokumen desain; jangan mengubah nilai baseline. Gunakan CSS variables dan pemetaan Tailwind v4 sebagai sumber styling bersama, bukan kode HEX berulang di komponen. Hindari template UI yang mengganti identitas desain.
- Gunakan CSS transitions/keyframes, transform/opacity dan Intersection Observer bila perlu. Hormati reduced motion dan aturan MI-01–MI-14. Efek artistik tidak menunda akses konten.
- Gunakan state lokal React untuk menu, preview dan formulir; useRef/useEffect untuk referensi DOM dan lifecycle sesuai kebutuhan. URL dan navigasi dikelola React Router. Tidak memerlukan global state library pada scope awal.

## Tooling kualitas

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

Strategi pengujian, target coverage logika inti dan quality gates mengikuti [Testing Strategy v2.9](panduan_testing_strategy.md). Strategi CI/CD menggunakan GitHub Actions sesuai [Deployment Strategy v3.0](panduan_deployment_strategy.md); konfigurasi workflow konkret ditetapkan saat implementasi. Tooling pengembangan tidak perlu masuk bundle browser.

## Dependency strategy

Core: React, React DOM, React Router, Lucide React. Tooling: Vite, React Router build/dev dan adapter yang dibutuhkan untuk build, Tailwind CSS, TypeScript, lint/format/testing. Ikuti klasifikasi dependencies/devDependencies yang sesuai generator dan kebutuhan build; daftar ini bukan manifest final. Integrasi kontak: @formspree/react saat fitur diimplementasikan. Conditional: validasi tambahan, optimasi aset atau library animasi apabila terbukti diperlukan. Tidak wajib Redux, Zustand, database, authentication, CMS, Docker, microservices, GSAP, Three.js atau WebGL pada V1. Jangan menambah fitur hanya karena sebuah paket tersedia.

## TECH-01–TECH-14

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

## Keputusan yang masih terbuka

Project Architecture v2.2, Routing System v2.3 dan [Data & Content Architecture v2.4](panduan_data_content_architecture.md) telah disetujui. [Design System Implementation v2.5](panduan_design_system_implementation.md) telah disetujui (CSS-first Tailwind, semantic tokens, typed variants). [Asset Management v2.6](panduan_asset_management.md) telah disetujui. [Contact Integration v2.7](panduan_contact_integration.md) telah disetujui: Formspree sebagai provider awal; akun, konfigurasi dan uji belum tersedia. [SEO & Performance v2.8](panduan_seo_performance.md) disetujui: metadata, sitemap, target Web Vitals/Lighthouse dan budget 900 KB. [Testing Strategy v2.9](panduan_testing_strategy.md) disetujui. [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui: Cloudflare Workers Static Assets dan Wrangler sebagai tooling deployment. [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui; M01 Project Initialization berikutnya. Versi spesifik paket dan kompatibilitas belum diuji. Aset final, konten asli, frame lengkap dan QA tetap menjadi pekerjaan terbuka.

## Referensi implementasi

- [React Router v7 — routing](https://reactrouter.com/7.13.1/start/framework/routing)
- [React Router v7 — pre-rendering](https://reactrouter.com/7.13.1/how-to/pre-rendering)
- [Tailwind CSS — React Router integration](https://tailwindcss.com/docs/installation/framework-guides/react-router)

Referensi versi 7.13.1 digunakan untuk menjelaskan konvensi major v7, bukan menetapkan versi patch instalasi.
