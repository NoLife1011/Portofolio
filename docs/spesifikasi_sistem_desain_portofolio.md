# Spesifikasi Sistem dan Desain Portofolio — baseline desain v2.0 / perencanaan v3.1

## Ringkasan praktis

Bangun portofolio Frontend Developer bergaya Neo-Japanese Midnight Bento / Silent Midnight. V1 mencakup beranda, karya dan studi kasus, kontak, responsivitas, aksesibilitas, serta metadata. Gunakan konten terkonfirmasi dan quality gates yang disetujui.

## Tujuan

Membangun portofolio pribadi Farrel R P sebagai **Frontend Developer**. Recruiter perlu dapat memahami profil, melihat kualitas implementasi antarmuka, mempelajari kontribusi pada proyek, dan menemukan saluran kontak dengan mudah.

Website portofolio merupakan proyek utama. Aplikasi contoh dalam draft awal tidak termasuk pekerjaan membangun aplikasi terpisah.

## Teknologi dan struktur konten

- React untuk komponen dan interaksi antarmuka.
- Tailwind CSS untuk styling responsif dan penerapan design tokens.
- Technology Stack v2.1 disetujui: TypeScript strict, Vite, Tailwind CSS v4, React Router v7 Framework Mode dengan static pre-rendering (`ssr: false`), CSS-first, Lucide React, Node.js 24 LTS, npm dan Git + GitHub. Tooling kualitas dan aturan teknis mengikuti [panduan technology stack](panduan_project_architecture.md#panduan-technology-stack). Gunakan HTML hasil build untuk rute publik; integrasi kontak melalui layanan/endpoint terpisah, bukan server action React Router pada mode statis. Versi paket spesifik dan hasil build belum diverifikasi.
- Project Architecture v2.2 disetujui: Hybrid Modular dengan `app/`, route modules, shared components, features, content, hooks, lib, types, styles dan aset; naming Inggris untuk source, alias `~/`, dan aturan PA-01–PA-14. Lihat [panduan project architecture](panduan_project_architecture.md#panduan-project-architecture).
- Routing System v2.3 disetujui: anchor beranda dan `/karya/:slug` untuk studi kasus, pre-render semua URL karya publik, navigasi keyboard, scroll restoration dan penanganan URL/slug tidak valid. HTTP 404 pada akses langsung memerlukan konfigurasi hosting yang diuji. Lihat [panduan routing system](panduan_project_architecture.md#panduan-routing-system).
- [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture) disetujui: konten lokal TypeScript strict, data publik terpisah dari draft, sumber tunggal `publishedProjects`, validasi sebelum build dan aturan DC-01–DC-14. Konten profil, keahlian, pengalaman, proyek, dan kontak dipisahkan dari komponen tampilan.
- [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) disetujui: Optimized Cinematic Asset System; WebP, SVG, WOFF2, varian responsif, target payload awal gambar/font 600 KB, pencatatan sumber dan izin, serta AM-01–AM-14. Tidak ada aset final atau budget aktual yang telah diuji.
- [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration) disetujui: Managed Contact Integration melalui Formspree dan @formspree/react; validasi client/server, perlindungan spam, data minimal, state nyata, pemberitahuan privasi dan CI-01–CI-14.
- [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) disetujui: Search-ready & Performance-first Architecture, metadata statis unik, sitemap, structured data faktual, Open Graph, target Core Web Vitals Good, budget awal 900 KB, dan SP-01–SP-14.
- [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) disetujui: Quality-first Testing Architecture, 24 skenario, coverage inti ≥80%, testing otomatis dan manual, Definition of Done serta QA-01–QA-14. Belum ada pengujian aktual.
- [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui: Static-first & Quality-gated Deployment, Cloudflare Workers Static Assets (assets-only), Wrangler, GitHub Actions, environment terpisah, persetujuan manual, versioning, rollback dan DEP-01–DEP-14. Belum ada deployment aktual.
- Bahasa Indonesia digunakan pada navigasi, tombol, formulir, pesan validasi, dan konten. Nama teknologi tetap mengikuti nama aslinya.
- Struktur teks disiapkan agar bahasa tambahan dapat diterapkan kemudian. Tombol pergantian bahasa belum termasuk versi pertama.
- Situs dapat dibangun sebagai frontend statis. Formulir menggunakan Formspree sebagai provider awal; form ID, penerima dan konfigurasi perlu disiapkan; kredensial rahasia tidak disimpan pada frontend.

## Konsep visual

**Neo-Japanese Midnight Bento (v1.9, nama kerja)** adalah pengembangan Cozy Bento & Dark Showcase: latar gelap bernuansa Midnight Blue dengan atmosfer malam yang sinematik, kartu modular membulat, ruang lega, pratinjau karya dominan, dan interaksi lembut, diperkaya estetika Jepang-modern, inspirasi anime dan budaya otaku secara subtil, serta ekspresi abstrak yang terkontrol. Identitas ini tetap diarahkan kepada recruiter. Alur baca tetap runtut dari atas ke bawah.

### Aturan visual

| ID | Aturan |
| --- | --- |
| V-01 | Gunakan Neo-Japanese Midnight Bento sebagai arah visual. |
| V-02 | Pertahankan dark theme dengan Midnight Blue sebagai fondasi. |
| V-03 | Gunakan estetika Jepang modern sebagai identitas dekoratif. |
| V-04 | Inspirasi anime dan budaya otaku diperbolehkan secara subtil, bukan sebagai tema fanpage. |
| V-05 | Gunakan elemen abstrak yang artistik dan terkontrol. |
| V-06 | Komposisi asimetris diperbolehkan tanpa mengganggu alur baca, navigasi, atau urutan fokus. |
| V-07 | Utamakan ruang kosong dan hierarki visual. |
| V-08 | Hindari karakter dan aset franchise sebagai identitas utama; gunakan aset orisinal atau aset dengan izin penggunaan yang sesuai. |
| V-09 | Gunakan animasi yang halus dan tidak berlebihan. Hormati `prefers-reduced-motion`. |
| V-10 | Jaga konsistensi visual pada seluruh halaman. |
| V-11 | Prioritaskan keterbacaan, aksesibilitas, dan pengalaman pengguna. Dekorasi tidak boleh menghalangi interaksi atau mengurangi kontras informasi. |
| V-12 | Karya asli tetap menjadi fokus utama portofolio. Dekorasi dan mockup tidak boleh disalahartikan sebagai karya asli. |
| V-13 | Bahasa Indonesia tetap menjadi bahasa antarmuka utama. Aksen tulisan Jepang bersifat opsional dan dekoratif, bukan pengganti navigasi, label, atau informasi penting; maknanya harus diperiksa sebelum digunakan. |
| V-14 | Sederhanakan dekorasi pada mobile tanpa menghilangkan identitas desain atau menyebabkan overflow horizontal. |

### Art Direction v1.3

Keputusan pemilik: Hybrid (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial), Anonymous Character, dan intensitas otaku Subtle. Siluet anonim adalah arahan ilustrasi dekoratif, bukan pengganti profil asli. Inspirasi Jepang dan manga tidak mendominasi antarmuka. Rincian dan status usulan penerapan terdapat pada [Art Direction Guidelines](panduan_design_finalization.md#panduan-art-direction).

### Arah eksplorasi visual (belum final)

- **Jepang-modern:** pola seigaiha atau asanoha, tekstur washi, sapuan tinta, bentuk bulan atau matahari, dan aksen editorial. Pilih seperlunya; tidak wajib memakai seluruh motif.
- **Abstrak:** bentuk organik, garis mengalir, lapisan transparan, grain halus, dan cahaya gradien lembut. Ornamen ditempatkan di luar area baca dan aksi utama.
- **Komposisi:** bento modular dengan kemungkinan panel asimetris pada hero dan karya unggulan; urutan konten dan fokus tetap logis.
- **Penerapan per bagian:** hero dan karya unggulan menjadi area eksplorasi visual utama; Tentang dan Keahlian memakai aksen yang lebih ringan; daftar dan detail karya mengutamakan screenshot; Kontak mengutamakan keterbacaan formulir.
- Desain siluet, motif utama, detail komposisi artistik di dalam section belum ditetapkan. Aturan gerakan mengikuti Motion & Interaction v1.8. Contoh di atas merupakan pilihan eksplorasi, bukan daftar aset yang wajib dibuat.


### Sistem warna Midnight Blue — v1.4 (disetujui)

[Panduan Color System & Accessibility](panduan_design_finalization.md#panduan-color-system) adalah sumber acuan utama untuk token warna, state interaksi, gradien, warna status, aturan CS-01–CS-10 dan tabel kontras. Gunakan `#02060E` untuk canvas, `#081322` untuk kartu, `#10233D` untuk elevated/pill, `#0356C5` untuk CTA, `#2563EB` untuk hover, `#0848A8` untuk active, `#F1F5F9` untuk teks utama, `#94A3B8` untuk teks sekunder, `#8294AC` untuk muted, `#93C5FD` untuk link, `#BFDBFE` untuk focus ring dan `#52749A` untuk border fungsional. Gunakan teks putih `#FFFFFF` pada CTA. Border dekoratif transparan bukan pengganti border fungsional.

Gunakan proporsi 60:30:10 sebagai panduan estetika. Gradient Midnight Signature, Midnight Glow, Silent Surface dan Lunar Reflection dipakai secara selektif. Warna status tidak menjadi dekorasi. Uji kontras setiap pasangan warna pada komponen nyata, termasuk batas tombol terhadap surface, fokus, gambar dan gradien. Tidak ada klaim bahwa website telah lolos audit WCAG 2.2 AA.

### Tipografi dan bentuk

Typography System v1.5 telah disetujui: **Cinematic Brush Typography**. Ikuti [Panduan Typography System](panduan_design_finalization.md#panduan-typography-system) sebagai acuan hierarki, ukuran responsif, spacing, font weight, token dan aturan TS-01–TS-12.

| Peran | Font | Ukuran acuan desktop / mobile |
| --- | --- | --- |
| Aksen artistik | Knewave 400 | 80–112px / 40–56px |
| Judul hero | Plus Jakarta Sans 700 | 52px / 34px |
| Judul bagian | Plus Jakarta Sans 700 | 32px / 24px |
| Judul kartu | Plus Jakarta Sans 600 | 20px / 18px |
| Isi | Inter 400 | 16px / 16px |
| Tag | Inter 500 | 12px / 12px |
| Aksen Jepang (opsional) | Yuji Boku 400 | 32–64px / 20–32px |

Teks brush hanya untuk dekorasi; informasi penting tetap terbaca dan tidak tertutup ilustrasi. Pertahankan bahasa Indonesia, heading semantik, pembesaran teks hingga 200%, fallback font, dan uji pemuatan font. Bentuk mengikuti Layout & Composition v1.6: radius 8px untuk thumbnail/elemen kecil, 16–20px untuk kartu proyek, 24–28px untuk kontainer besar, bentuk kapsul untuk tombol, tag dan navigasi terpilih, serta radius 0px untuk garis editorial/dekorasi.

### Layout & Composition v1.6 (disetujui)

Ikuti [Panduan Layout & Composition](panduan_design_finalization.md#panduan-layout-composition) untuk Hybrid Cinematic Bento, grid 12–8–4, breakpoint, max-width konten 1280px, spacing berbasis 4px, komposisi section, bentuk dan aturan LC-01–LC-12. Hero merupakan area paling ekspresif; showcase mengutamakan screenshot asli. Gunakan alur baca dan fokus yang logis. Pada mobile, susun ulang layout dengan informasi dan CTA mendahului dekorasi; jangan hanya mengecilkan desktop.

### Component Design System v1.7 (disetujui)

Ikuti [Panduan Component Design](panduan_design_finalization.md#panduan-component-design) untuk Cinematic Minimalist Components, varian Primary/Secondary/Ghost/IconButton, ProjectCard/SkillCard/EditorialCard/AtmosphericCard, navigasi kapsul, preview yang dipilih secara manual, formulir, komponen dekoratif, kandidat ikon Lucide dan arsitektur komponen React. Target desain kontrol mandiri minimal 44×44px; tombol utama besar minimal 52px, input minimal 48px, textarea minimal 120px. Gunakan border fungsional, label, status, focus-visible dan ukuran responsif sesuai panduan. Efek hover hanya untuk elemen interaktif. Perilaku gerakan mengikuti Motion & Interaction v1.8.

### Motion & Interaction System v1.8 (disetujui)

Ikuti [Panduan Motion & Interaction](panduan_design_finalization.md#panduan-motion-interaction) untuk Midnight Flow Motion, timeline hero dekoratif hingga 850ms, durasi 0/120/180/250/400/600ms, easing, micro-interaction dan aturan MI-01–MI-14. Nama, peran, deskripsi dan CTA tersedia sejak awal. Gunakan pendekatan CSS-first, preview manual, tanpa preloader pemblokir atau scroll hijacking. Parallax desktop opsional maksimal 12px; nonaktifkan pada mobile dan reduced motion. Ambient default satu rangkaian maksimal 4 detik; animasi berulang opsional dengan kontrol penghenti. Fokus langsung terlihat, hormati prefers-reduced-motion dan jangan menyembunyikan informasi ketika animasi gagal.

### Visual Mockup v1.9 — hasil review

Pemilik menyatakan 7/7 aspek visual sesuai. Gunakan [panduan visual mockup](panduan_design_finalization.md#panduan-visual-mockup) sebagai acuan penyempurnaan Silent Midnight: expressive dry brush sebagai dekorasi, atmosfer lebih gelap, glow lokal, siluet anonim yang tidak dominan, dan negative space. Pertahankan grid, token, font fungsional, serta aturan aksesibilitas sebelumnya. Persetujuan arah visual bukan audit implementasi atau konfirmasi render Revision 02; frame lanjutan dan aset final masih terbuka.

## Struktur halaman

1. **Navigasi mengambang:** nama personal dan tautan Beranda, Tentang, Keahlian, Karya, Kontak. Menu mobile dapat dioperasikan dengan keyboard.
2. **Hero:** nama, peran Frontend Developer, deskripsi ringkas, tombol Lihat Karya dan Hubungi Saya. Status ketersediaan hanya ditampilkan setelah dikonfirmasi.
3. **Karya unggulan:** banner bento berisi preview proyek. Thumbnail mengganti gambar utama. Sebelum aset asli tersedia, gunakan ilustrasi antarmuka netral dengan label placeholder.
4. **Tentang:** narasi singkat tentang fokus frontend dan pendekatan belajar atau bekerja; foto/avatar menyusul.
5. **Keahlian:** kelompok kemampuan relevan yang telah dikonfirmasi. Hindari persentase kemampuan yang tidak memiliki dasar.
6. **Perjalanan:** pengalaman atau perjalanan belajar faktual. Jangan menampilkan tahun dan jabatan contoh sebagai riwayat nyata.
7. **Karya:** grid hingga tiga kolom pada desktop, dua jika ruang cukup pada tablet, dan satu pada ponsel. Siapkan tiga slot sementara; jumlah karya publik mengikuti materi asli.
8. **Kontak:** formulir Nama, Email, Pesan, serta saluran kontak asli.
9. **Halaman detail karya:** tujuan, peran/kontribusi, fitur, teknologi, tantangan implementasi, solusi, hasil, screenshot, serta demo dan repositori jika tersedia. Sediakan navigasi kembali ke daftar karya.

10. **Footer:** penutup minimal, layout horizontal pada desktop dan dapat ditumpuk pada mobile. Informasi/tautan yang belum tersedia tidak ditampilkan sebagai data asli.

## Perilaku dan kualitas

- Hover kartu interaktif: pergeseran ke atas maksimal 4px dan perubahan border sekitar 250ms bila preferensi motion mengizinkan; kartu informatif tidak memberi kesan dapat diklik.
- Fokus keyboard terlihat jelas; informasi atau aksi tidak hanya tersedia lewat hover.
- Pengaturan `prefers-reduced-motion` mengurangi atau meniadakan gerakan yang tidak diperlukan.
- Thumbnail preview berupa tombol berlabel dengan status pilihan yang dapat dipahami pembaca layar.
- Gambar memiliki teks alternatif sesuai fungsinya dan ukuran yang mencegah pergeseran tata letak.
- Gunakan struktur heading semantik dan label formulir yang terhubung dengan input.
- Formulir memiliki validasi, status mengirim, sukses, dan gagal. Pesan sukses hanya muncul setelah provider mengonfirmasi penerimaan submission; bukan bukti notifikasi masuk inbox.
- Tombol demo, repositori, dan sosial hanya aktif jika tujuan valid tersedia.
- Halaman memiliki judul, deskripsi, canonical, favicon, dan metadata berbagi yang sesuai; sitemap, indexing, structured data, semantic HTML, budget transfer awal dan target audit mengikuti [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance).

## Kriteria selesai versi pertama

- Tata letak nyaman pada ponsel dan desktop tanpa overflow horizontal.
- Navigasi, preview, detail karya, dan tombol kembali berfungsi.
- Konten publik menggunakan data asli; placeholder dibersihkan atau bagian yang belum siap disembunyikan.
- Tidak ada karya, pengalaman, metrik, atau keterampilan rekaan yang disajikan sebagai fakta.
- Kontak dan pengiriman formulir melalui Formspree, validasi server, spam protection, status submission, notifikasi inbox dan Reply-To diverifikasi; pemberitahuan privasi tersedia sebelum publikasi.
- Alur utama dapat digunakan dengan keyboard dan pengaturan pengurangan animasi dihormati.
- Arah artistik mengikuti keputusan Hybrid, Anonymous Character, dan Subtle; visual karakter tidak disajikan sebagai foto asli pemilik.
- Penerapan estetika Jepang dan abstraksi mengikuti V-01–V-14, tidak menutupi konten atau kontrol, serta tetap nyaman pada mobile dan desktop.

- Color System v1.4 diterapkan sesuai token dan CS-01–CS-10; kontras teks, komponen dan state, termasuk focus-visible, diperiksa pada implementasi.

- Typography System v1.5 diterapkan sesuai TS-01–TS-12; uji font asli, fallback, pembesaran teks, pembungkusan teks dan keterbacaan di atas ilustrasi.

- Layout & Composition System v1.6 diterapkan sesuai LC-01–LC-12; uji reflow pada viewport sempit, breakpoint, pembesaran teks, urutan baca/fokus, dan tidak adanya overflow horizontal.

- Component Design System v1.7 diterapkan sesuai CD-01–CD-14; uji varian, state, target sentuh, akses keyboard, kontras, status asinkron, validasi dan kegagalan pengiriman.

- Motion & Interaction v1.8 diterapkan sesuai MI-01–MI-14; uji fungsi tanpa animasi, reduced motion, akses keyboard, kontrol gerakan, performa, dan perilaku desktop/mobile pada perangkat nyata.

## Design Finalization v2.0 dan Design Freeze

Pemilik menyetujui seluruh enam poin finalisasi. Baseline desain dan scope V1 mengikuti [Design Finalization & Handoff v2.0](panduan_design_finalization.md#panduan-design-finalization), termasuk DF-01–DF-08. Perubahan konsep, token utama atau scope membutuhkan persetujuan pemilik; perbaikan bug, aksesibilitas dan performa tetap wajib. Seluruh panduan versi sebelumnya tetap menjadi acuan sistem masing-masing. Review arah visual telah disetujui, tetapi belum ada implementasi, render lengkap seluruh frame, aset final atau audit kepatuhan WCAG. Technical Architecture & Development Planning mencakup persetujuan [Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), dan [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system). [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture) juga telah disetujui. [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation) telah disetujui: Token-driven Styling Architecture, `tokens.css`, pemetaan CSS-first Tailwind, typed variants dan DSI-01–DSI-14. [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) telah disetujui. [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration) disetujui; [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) disetujui; [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) disetujui; [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui; [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui; 11/11 tahap teknis disetujui. Tahap implementasi dimulai dari M01 Project Initialization. Konfigurasi Formspree, domain, implementasi, audit SEO/performa, pelaksanaan pengujian dan deployment masih terbuka. Aset final belum tersedia. Baseline desain v2.0 tidak berubah.

Kriteria penerapan teknis: uji semua token dan utility, state, breakpoint, font fallback dan motion melalui browser serta production build. Nilai desain tidak berubah.

## Pengembangan opsional

Pilihan bahasa, tema terang, CMS, dan fitur tambahan dipertimbangkan setelah versi pertama selesai. Fitur tersebut belum menjadi kewajiban implementasi awal.
