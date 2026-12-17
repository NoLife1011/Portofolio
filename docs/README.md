# Dokumentasi Portofolio Farrel R P — v3.1

Dokumen ini menjadi acuan pembuatan website portofolio pribadi Farrel R P sebagai **Frontend Developer**, dengan penyajian yang membantu recruiter menilai kemampuan dan karya.

## Ringkasan praktis

Portofolio ini ditujukan untuk recruiter dan menggunakan bahasa Indonesia. Acuan resminya adalah perencanaan v3.1 dan Design Freeze v2.0. Baca spesifikasi, finalisasi desain, dan roadmap terlebih dahulu, lalu panduan fitur terkait.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Daftar dokumen

- [Spesifikasi sistem dan desain](spesifikasi_sistem_desain_portofolio.md): ruang lingkup, teknologi, tampilan, interaksi, dan kriteria selesai.
- [Panduan konten personal branding](panduan_konten_personal_branding.md): struktur konten dan aturan penggunaan placeholder.
- [Art Direction Guidelines](panduan_art_direction.md): keputusan Hybrid, Anonymous Character, Subtle, dan usulan penerapan artistik.
- [Color System & Accessibility](panduan_color_system.md): palet, token, state, gradien, status, aturan CS-01–CS-10, dan pemeriksaan kontras.
- [Typography System v1.5](panduan_typography_system.md): Cinematic Brush, peran font, hierarki responsif, spacing, token dan aturan TS-01–TS-12.
- [Layout & Composition System v1.6](panduan_layout_composition.md): Hybrid Cinematic Bento, grid responsif, spacing, bentuk, komposisi tiap bagian, dan aturan LC-01–LC-12.
- [Component Design System v1.7](panduan_component_design.md): Cinematic Minimalist Components, tombol, kartu, navigasi, preview, formulir, ikon, arsitektur komponen, dan aturan CD-01–CD-14.
- [Motion & Interaction System v1.8](panduan_motion_interaction.md): Midnight Flow Motion, timeline hero, timing, easing, micro-interaction, performa, aksesibilitas, dan aturan MI-01–MI-14.
- [Visual Mockup & Review v1.9](panduan_visual_mockup.md): hasil review 7/7, arahan Silent Midnight, batas verifikasi, dan checklist Design Finalization.
- [Design Finalization & Handoff v2.0](panduan_design_finalization.md): baseline resmi, scope, rancangan section responsif, aset, handoff, Design Freeze, dan pekerjaan terbuka.
- [Panduan visualisasi](prompt_visualisasi_google_flow.md): referensi visual untuk desktop dan mobile.
- [Technology Stack v2.1](panduan_technology_stack.md): stack yang disetujui, rendering, dependensi, keamanan dan aturan TECH-01–TECH-14.
- [Project Architecture v2.2](panduan_project_architecture.md): Hybrid Modular, struktur repository, batas dependensi, naming, alias dan aturan PA-01–PA-14.
- [Routing System v2.3](panduan_routing_system.md): URL Indonesia, slug studi kasus, static pre-rendering, navigasi, 404 dan aturan RS-01–RS-14.
- [Data & Content Architecture v2.4](panduan_data_content_architecture.md): Typed Content-driven Architecture, skema data, alur publikasi, validasi dan aturan DC-01–DC-14.

- [Design System Implementation v2.5](panduan_design_system_implementation.md): CSS-first Tailwind, pemetaan token, responsive styling, typed variants dan DSI-01–DSI-14.

- [Asset Management v2.6](panduan_asset_management.md): format, responsive images, font, budget, pipeline, lisensi dan AM-01–AM-14.
- [Asset registry](asset_registry.md): template pencatatan aset dan status verifikasi.
- [Contact Integration v2.7](panduan_contact_integration.md): Formspree, validasi, status, spam protection, privasi dan CI-01–CI-14.

- [SEO & Performance v2.8](panduan_seo_performance.md): metadata, sitemap, indexing, JSON-LD, Web Vitals, budget 900 KB dan SP-01–SP-14.

- [Testing Strategy v2.9](panduan_testing_strategy.md): Quality-first, test cases, coverage, browser, visual, accessibility, quality gates dan QA-01–QA-14.

- [Deployment Strategy v3.0](panduan_deployment_strategy.md): Cloudflare Workers Static Assets, Wrangler, CI/CD, environment, versioning, rollback dan DEP-01–DEP-14.

- [Development Roadmap v3.1](panduan_development_roadmap.md): tujuh tahap utama dalam lingkup aktif, dependensi, deliverable, acceptance criteria dan aturan DR-01–DR-14.

## Keputusan yang sudah disepakati

- Urutan kerja mengikuti permintaan desktop-first pada 15 Desember 2026 dan pembatasan lingkup pada 17 Desember 2026. Fokus Tahap 2–6 adalah desktop. Tablet/mobile disempurnakan pada Tahap 7A, diikuti QA akhir Tahap 7B dan review pemilik. Tahap publikasi dihapus dari lingkup aktif; pekerjaan berikutnya menunggu arahan baru. Rincian ada di panduan roadmap.

- Peran utama: Frontend Developer.
- Teknologi: React, TypeScript strict, Vite, Tailwind CSS v4, React Router v7 Framework Mode (static pre-rendering), CSS-first, Lucide React, Node.js 24 LTS, npm, Git + GitHub; tooling kualitas mengikuti [Technology Stack v2.1](panduan_technology_stack.md). Tidak memerlukan database atau server rendering saat runtime untuk halaman publik. Design Freeze v2.0 tetap berlaku.
- Konsep visual baseline v2.0: **Neo-Japanese Midnight Bento** (nama kerja), pengembangan Cozy Bento & Dark Showcase dengan estetika Jepang-modern, inspirasi budaya otaku yang subtil, dan aksen abstrak terkontrol.
- Palet utama yang disetujui: **Midnight Blue Gradient**, dari `#02060E` (Midnight Black) ke `#0356C5` (Midnight Blue). Palet ungu sebelumnya digantikan. Tipografi, struktur bento, target recruiter, serta aksesibilitas tetap dipertahankan. Aturan visual V-01–V-14 terdapat pada spesifikasi sistem dan desain.
- Color System v1.4 disetujui: palet monokrom Midnight Blue, token permukaan dan teks, state interaksi, gradien, warna status, proporsi estetika 60:30:10, dan aturan CS-01–CS-10. Target WCAG 2.2 AA; pemeriksaan kontras solid telah dihitung ulang, pengujian antarmuka nyata belum dilakukan. Merah, kuning dan hijau hanya untuk status; aksen cyan tambahan bukan default.
- Art Direction v1.3 disetujui: **Hybrid** (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial), **Anonymous Character**, dan intensitas otaku **Subtle**.
- Typography System v1.5 disetujui: **Cinematic Brush Typography**. Knewave untuk aksen artistik, Plus Jakarta Sans untuk heading informatif, Inter untuk isi dan antarmuka, Yuji Boku opsional untuk aksara Jepang. Hierarki ukuran, spacing, token dan aturan TS-01–TS-12 mengikuti panduan tipografi. Font asli referensi tidak teridentifikasi; aset dan pengujian browser belum tersedia.
- Layout & Composition System v1.6 disetujui: **Hybrid Cinematic Bento**, grid 12–8–4, breakpoint desktop ≥1024px dan tablet ≥768px, max-width konten 1280px, spacing berbasis 4px, susunan section responsif dan aturan LC-01–LC-12.
- Component Design System v1.7 disetujui: **Cinematic Minimalist Components** (Soft Bento, Editorial, Cinematic), varian kontrol dan kartu, target area sentuh 44×44px, state fungsional, Lucide sebagai kandidat ikon, dan aturan CD-01–CD-14.
- Motion & Interaction System v1.8 disetujui: **Midnight Flow Motion**, CSS-first, timing dan easing konsisten, hero dekoratif singkat, preview manual, reduced motion, tanpa scroll hijacking, tanpa preloader yang memblokir. Parallax dan gerakan berulang bersifat opsional; performa dan aksesibilitas harus diuji.
- Visual Mockup v1.9: review pemilik 7/7 aspek sesuai. Arahan penyempurnaan Silent Midnight mencakup expressive dry brush, deep midnight atmosphere, ilustrasi anonim lebih subtil dan negative space lebih luas. Nilai design tokens dan struktur yang disetujui tetap berlaku. Detail aset, frame lanjutan, dan hasil pengujian implementasi masih terbuka; tidak ada render Revision 02 baru dalam pembaruan ini. Lihat [panduan visual mockup](panduan_visual_mockup.md).
- Detail ilustrasi, proporsi inspirasi, motif, dan penempatan ornamen dalam panduan Art Direction masih berupa usulan kerja. Komposisi struktural mengikuti panduan layout v1.6. Aset final belum tersedia.
- Bahasa awal: Indonesia. Dukungan bahasa lain bersifat opsional untuk pengembangan berikutnya.
- Konten dan gambar asli akan diberikan kemudian.
- Kumo, Loka, dan Sora UI dari draft awal bukan karya pemilik portofolio dan tidak dipakai sebagai karya nyata.
- Detail karya menggunakan halaman studi kasus.
- Project Architecture v2.2 dan Routing System v2.3 telah disetujui: Hybrid Modular, app/, alias `~/`, route `/karya/:slug`, anchor beranda, daftar pre-render konkret dan penanganan 404. Design Freeze v2.0 tetap berlaku.
- Data & Content Architecture v2.4 disetujui: TypeScript lokal, `publishedProjects` sebagai sumber tunggal karya publik, draft terpisah, validasi sebelum build, UI Indonesia dan konten terkonfirmasi saja.
- Design System Implementation v2.5 disetujui: Token-driven Styling Architecture, `tokens.css` sebagai sumber nilai, CSS-first, typed variants, responsivitas dan reduced motion. Nilai baseline tetap.
- Asset Management v2.6 disetujui: Optimized Cinematic Asset System, WebP utama, SVG selektif, WOFF2 self-hosted jika memungkinkan, responsive images, target awal gambar/font 600 KB dan registry izin. Belum ada aset produksi yang diverifikasi.
- [Contact Integration v2.7](panduan_contact_integration.md) disetujui: Managed Contact Integration, Formspree, @formspree/react, validasi client/server, anti-spam, data minimal dan konfirmasi submission nyata. Akun dan integrasi belum dikonfigurasi.
- [SEO & Performance v2.8](panduan_seo_performance.md) disetujui: Search-ready & Performance-first Architecture; static metadata, sitemap dari konten publik, target Core Web Vitals Good, Lighthouse 90/95/95/95, budget awal 900 KB (gambar/font 600 KB). Belum ada audit.
- [Testing Strategy v2.9](panduan_testing_strategy.md) disetujui: Vitest, React Testing Library, Playwright, axe-core + manual, 24 skenario, coverage ≥80% per metrik logika inti, nol bug Critical/High dan Definition of Done. Checklist 10/10 merupakan persetujuan kriteria, bukan hasil tes.
- [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui: assets-only hosting, GitHub Flow dan GitHub Actions, local/preview/production, persetujuan release manual, HTTP 404, caching, HTTPS, rollback. Checklist 10/10 merupakan persetujuan kriteria, bukan hasil deployment.
- [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui: Milestone-driven Incremental Development, kini dibatasi sampai M07A/M07B, review dan quality gates pada setiap milestone. Target versi website untuk publikasi kelak tetap v1.0.0; publikasi berada di luar pekerjaan saat ini. Panduan deployment menjadi referensi untuk arahan berikutnya.
- Versi pertama mencakup desain responsif, preview interaktif, kontak yang berfungsi, akses keyboard, dan dukungan pengurangan animasi.

- Design Finalization v2.0: seluruh enam poin disetujui pemilik. Design Freeze berlaku; penyelesaian aset, render lanjutan dan pengujian implementasi tetap terbuka. Lihat [panduan finalisasi](panduan_design_finalization.md).

## Data yang masih dibutuhkan

Judul dan rincian karya asli, kemampuan yang benar-benar dikuasai, perjalanan belajar atau pengalaman, screenshot, foto atau avatar, serta email dan tautan sosial asli. Formspree dipilih; form ID, email penerima, konfigurasi provider, akun Cloudflare, repository, domain resmi dan pipeline aktual masih diperlukan.

Dokumentasi dapat digunakan untuk memulai kerangka antarmuka dengan placeholder. Publikasi membutuhkan penggantian placeholder dan pemeriksaan seluruh klaim serta tautan.

## Status final dan tahap implementation

Paket v3.1 adalah baseline perencanaan resmi, dengan persetujuan desain 11/11 dan teknis 11/11. Design Freeze v2.0 tidak berubah. Versi tiap panduan menunjukkan asal keputusan; v3.1 bukan versi website yang sudah dirilis. Tahap berikut: M01 Project Initialization sesuai [Development Roadmap](panduan_development_roadmap.md). Pada saat baseline disetujui, belum ada milestone yang lulus gate (0/8); starter dan hasil verifikasi berikutnya dicatat terpisah di repository implementasi. Aset final, konten asli, frame lanjutan, akun layanan, domain dan pengujian tetap perlu diselesaikan. Dokumen ini bukan bukti production build atau publikasi.
