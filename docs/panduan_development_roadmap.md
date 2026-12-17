# Development Roadmap v3.1

## Ringkasan praktis

Lingkup aktif terdiri dari tujuh tahap utama, sampai M07A tablet/mobile dan M07B QA akhir. M01 menyiapkan proyek dan membuktikan instalasi, lockfile, dev server, pemeriksaan kode, test, serta build statis. Setiap milestone memerlukan hasil verifikasi dan review pemilik sebelum lanjut. Publikasi tidak termasuk pekerjaan saat ini; target versi website untuk publikasi kelak tetap v1.0.0.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan baseline

Disetujui pemilik pada 14 Desember 2026. Milestone-driven Incremental Development menjadi metode implementasi resmi. Perencanaan desain 11/11 dan teknis 11/11 disetujui; angka tersebut tidak menunjukkan penyelesaian coding atau QA. Paket v3.1 adalah baseline perencanaan final; Design Freeze v2.0 dan seluruh panduan sistem yang telah disetujui tetap berlaku. Target website v1.0.0 (bukan versi paket dokumen).

Rujukan utama: [Spesifikasi](spesifikasi_sistem_desain_portofolio.md), [Design Finalization](panduan_design_finalization.md), [Technology Stack](panduan_technology_stack.md), [Project Architecture](panduan_project_architecture.md), [Routing](panduan_routing_system.md), [Data & Content](panduan_data_content_architecture.md), [Design System Implementation](panduan_design_system_implementation.md), [Asset Management](panduan_asset_management.md), [Contact Integration](panduan_contact_integration.md), [SEO & Performance](panduan_seo_performance.md), [Testing Strategy](panduan_testing_strategy.md), [Deployment Strategy](panduan_deployment_strategy.md).

## Metode dan milestone

### Pembaruan urutan atas permintaan pemilik

Pada 15 Desember 2026, pemilik meminta pengerjaan desktop didahulukan. Tahap 2–6 difokuskan pada implementasi dan review desktop, dengan acuan utama 1440px. Penyempurnaan tablet/mobile menjadi pekerjaan pengembangan terakhir pada Tahap 7A, dilanjutkan QA menyeluruh pada Tahap 7B.

Pada 17 Desember 2026, pemilik membatasi pekerjaan sampai Tahap 7 dan meminta Tahap 8 dihapus. Tahap publikasi dihapus dari urutan, daftar pekerjaan dan pelacakan aktif. Setelah Tahap 7B, berhenti untuk review dan tunggu arahan baru pemilik. Panduan deployment dipertahankan sebagai referensi untuk kemungkinan pekerjaan berikutnya; bukan izin menyiapkan atau menjalankan publikasi. Keputusan desain, stack dan persyaratan kualitas tetap berlaku. Pekerjaan yang belum terverifikasi tetap dicatat terbuka.

Kriteria desktop digunakan untuk review sementara Tahap 2–6. Kriteria tablet/mobile yang tertunda dicatat sebagai belum diverifikasi sampai Tahap 7A. Hasil pengujian yang sudah ada tetap menjadi riwayat. Token, breakpoint, layout responsif, aksesibilitas, dan target akhir V1 mengikuti spesifikasi yang disetujui.

Incremental, modular, quality-first, design-driven, content-driven, release-gated. Setiap milestone memiliki pekerjaan, deliverable, acceptance criteria, dan review. Estimasi tanggal tidak ditetapkan karena kapasitas waktu dan aset belum diketahui. Semua status milestone pada saat baseline disetujui adalah belum selesai; M01 dimulai setelah persetujuan. Catat hasil aktual terpisah dari baseline.

### Tahap 1 — Persiapan Proyek (M01)

M01 adalah kode untuk Milestone 01, yaitu tahap pertama. Nama yang digunakan dalam tampilan dan komunikasi adalah Tahap 1 — Persiapan Proyek.

Branch usulan `chore/project-initialization` (jenis chore untuk setup tooling; melengkapi GitHub Flow).

- Inisialisasi repository Git dan siapkan Node.js 24 LTS + npm.
- Setup React Router v7 Framework Mode + Vite; TypeScript strict dan alias `~/`.
- Integrasi Tailwind v4; setup ESLint, Prettier, Vitest, React Testing Library, Playwright dan tooling pengujian awal.
- Masukkan paket dokumentasi v3.1 ke `docs/` serta README operasional di root.
- Verifikasi instalasi dan lockfile, development server, lint, format check, typecheck, test awal dan production build static-first.

Deliverable: starter repository yang dapat dijalankan dan dibangun ulang. Gate: dependency install pada Node 24 berhasil, lockfile tercatat, lint/typecheck dan build awal lulus; smoke test awal dicatat. GitHub remote dapat dihubungkan oleh pemilik tanpa memerlukan deployment produksi pada M01. Jangan membuat lockfile palsu atau mengklaim gate lulus tanpa bukti.

### M02 — Design Foundation

Branch `feature/design-foundation`.

- Terapkan `tokens.css`, theme variables, typography/font fallback, spacing, radius, dan motion tokens sesuai baseline.
- Buat Button/IconButton, Card/Tag/Alert, Input/Textarea serta Container/Section/BentoGrid (SectionHeading mengikuti panduan komponen).
- Uji variant, keyboard/focus, reduced motion dan kontras pada desktop. Penyempurnaan serta review tablet/mobile dijadwalkan pada Tahap 7A.

Deliverable: reusable design system Silent Midnight. Gate: token sesuai baseline, state dan komponen dasar lulus review serta pengujian relevan. File font/aset berizin dibutuhkan untuk verifikasi visual final.

### M03 — Application Shell

Branch `feature/application-shell`.

- Root layout, route beranda dan studi kasus, floating navbar desktop, footer. Penyempurnaan menu mobile dijadwalkan pada Tahap 7A.
- Anchor navigation, scroll restoration, halaman 404 dan artefak statis.
- Uji navigasi, refresh, keyboard, routing, dan keluaran build; HTTP 404 pada hosting diverifikasi di preview.

Deliverable tahap ini adalah kerangka navigasi desktop. Gate tahap ini mencakup navigasi, refresh, keyboard dan routing yang berfungsi pada build desktop. Gate menu serta navigasi tablet/mobile diverifikasi pada Tahap 7A.

### M04 — Homepage Development

Branch `feature/homepage`.

- Hero, Anonymous Character/ornamen, Featured, About, Skills, Journey, Projects dan Contact shell.
- Review semua section desktop sesuai layout dan motion. Adaptasi serta review tablet/mobile dijadwalkan pada Tahap 7A.

Deliverable: beranda lengkap secara struktural, data belum tersedia diberi label dalam development atau disembunyikan pada publik. Gate: layout sesuai baseline tanpa overflow; konten dan aksi utama tidak tertutup dekorasi.

### M05 — Project Showcase & Case Study

Branch `feature/project-showcase`.

- Model TypeScript dan validasi data publik; ProjectCard, ProjectShowcase, thumbnail selector, halaman detail.
- Screenshot dan alur karya desktop, URL dari publishedProjects, invalid slug dan empty state. Varian gambar serta penyajian tablet/mobile diselesaikan pada Tahap 7A.
- Verifikasi keaslian dan izin publikasi karya.

Deliverable: galeri dan studi kasus berbasis data. Gate: alur karya teruji, hanya karya terkonfirmasi dipublikasikan. Data/kontrak model minimal dan fixture yang terisolasi dapat disiapkan lebih awal agar M04 tidak memblokir M05; keduanya dapat berjalan paralel setelah M03.

### M06 — Contact & SEO Integration

Branch `feature/contact-seo`.

- ContactForm, validasi, Formspree test dan production, state loading/success/error/unavailable.
- Spam protection, privacy notice, metadata, canonical, OG, sitemap, robots, JSON-LD.
- Optimasi gambar, font, JS/CSS, audit awal budget 900 KB (600 KB gambar/font).

Deliverable: kontak terintegrasi dan website siap audit SEO. Gate: mock dan live contact terverifikasi (submission dan inbox berbeda); metadata dan budget diperiksa. Akun dan form ID harus tersedia untuk uji provider nyata. Verifikasi produksi berada di luar lingkup aktif dan menunggu arahan baru pemilik.

### M07 — Penyempurnaan Mobile dan QA Akhir

Branch `fix/release-candidate` (jika perbaikan dibutuhkan).

#### Tahap 7A — Tablet dan mobile

- Adaptasikan seluruh halaman dan komponen setelah desktop ditinjau, termasuk navbar/menu, hero, karya, studi kasus, formulir dan footer.
- Terapkan grid 8/4 dan breakpoint 768/1024px, ukuran kontrol, tipografi, spacing, urutan konten, dan gambar sesuai baseline.
- Periksa menu mobile, Escape/fokus, keyboard, sentuhan, reduced motion, kontras, reflow 320 CSS px, dan pembesaran teks 200%.
- Verifikasi batas breakpoint, screenshot tablet/mobile, performa, serta budget pada perangkat yang relevan. Catat keterbatasan pengujian perangkat nyata.

Gate Tahap 7A adalah layout tablet/mobile yang berfungsi dan ditinjau pemilik, tanpa overflow atau kehilangan akses terhadap informasi dan aksi utama. Selesaikan kriteria responsif yang ditunda dari Tahap 2–6.

#### Tahap 7B — QA menyeluruh

- Jalankan 24 test case awal, unit/component/integration, Playwright E2E/cross-browser, visual regression dan review manual.
- Accessibility otomatis/manual, Lighthouse dan budget audit; perbaiki Critical/High, selesaikan Definition of Done.

Deliverable: release candidate dengan laporan QA dan persetujuan visual. Gate: seluruh gate pra-publikasi terpenuhi, bukti tersedia, coverage inti memenuhi 80% per metrik. Gunakan preview/staging untuk pengujian yang membutuhkan hosting; siapkan infrastruktur preview lebih awal tanpa mengaktifkan publikasi produksi. Field Web Vitals yang belum memiliki data dicatat belum terukur.

## Dependensi dan prioritas

Urutan aktif adalah M01 -> M02 -> M03 -> (M04 dan M05) -> M06 -> M07A tablet/mobile -> M07B QA akhir -> review pemilik. Pengujian fungsi desktop berjalan sepanjang development. Persiapan konten, aset, akun dan preview dapat dimulai sejak M01. Prioritas P0 mencakup fondasi, navigasi, karya, kontak dan aksesibilitas. P1 mencakup ilustrasi, motion, SEO, optimasi dan konsistensi. P2 mencakup penyempurnaan dekorasi di luar minimum baseline. P3 mencakup tema terang, multilingual, CMS dan fitur setelah V1.

## Workflow dan tanggung jawab

Baca spesifikasi -> acceptance criteria -> branch dan implementasi -> test & review -> persetujuan dan merge -> catat perubahan. Gunakan commit konvensional, changelog untuk perubahan kode; perubahan baseline/scope mengikuti DF-01–DF-08 dan persetujuan pemilik. Pemilik memberi data/izin aset asli, review keputusan dan hasil, mengelola akses GitHub/Formspree/Cloudflare/domain dan menyetujui release. Asisten membantu kode, spesifikasi, persiapan aset, test/debugging dan konfigurasi; akses akun dan hasil test lokal tidak diasumsikan. Tidak ada pekerjaan otomatis di luar sesi yang telah dijalankan.

## Readiness dan pelacakan

| Milestone | Status saat baseline disetujui | Bukti penerimaan |
| --- | --- | --- |
| M01 | Belum selesai; mulai implementation | Instalasi, lockfile, lint/typecheck, build dan smoke |
| M02 | Belum dimulai | Review token dan primitives |
| M03 | Belum dimulai | Shell, routing dan navigasi |
| M04 | Belum dimulai | Review seluruh beranda |
| M05 | Belum dimulai | Data, karya dan studi kasus |
| M06 | Belum dimulai | Kontak dan SEO |
| M07 | Belum dimulai | Review tablet/mobile, QA menyeluruh dan release candidate |

Tabel di atas mempertahankan status awal pada baseline untuk tujuh tahap yang masih berada dalam lingkup aktif; hasil aktual tersedia pada laporan milestone. Angka progres dalam laporan lama merupakan riwayat sebelum pembatasan lingkup, bukan progres baru. Milestone tidak dihitung selesai dari persetujuan dokumen. M01–M03 tidak perlu menunggu domain, akun atau semua aset; jangan memublikasikan fixture, data privat atau konten rekaan. Setelah M07B, serahkan laporan QA dan daftar pekerjaan terbuka untuk review pemilik. Pekerjaan berikutnya memerlukan arahan baru.

## DR-01–DR-14

| ID | Aturan |
| --- | --- |
| DR-01 | Menggunakan Milestone-driven Incremental Development. |
| DR-02 | Mengikuti dokumentasi resmi proyek. |
| DR-03 | Memulai dari fondasi sebelum fitur kompleks. |
| DR-04 | Menentukan acceptance criteria sebelum implementasi. |
| DR-05 | Menggunakan branch sesuai pekerjaan. |
| DR-06 | Melakukan pengujian sejak awal development. |
| DR-07 | Mengutamakan fitur inti V1. |
| DR-08 | Tidak menambahkan scope tanpa persetujuan. |
| DR-09 | Mencatat perubahan teknis dan bug. |
| DR-10 | Menjaga keaslian konten dan aset. |
| DR-11 | Mengukur progress berdasarkan hasil nyata. |
| DR-12 | Melakukan review pada setiap milestone. |
| DR-13 | Memenuhi quality gates sebelum release. |
| DR-14 | Mematuhi Design Freeze v2.0. |

Roadmap disetujui sebagai rencana, bukan bukti implementasi. Tidak ada tanggal release, domain, aset final, akun layanan atau hasil QA yang ditetapkan melalui persetujuan ini.
