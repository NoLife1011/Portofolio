# Development Roadmap v3.1

## Ringkasan praktis

Lingkup aktif terdiri dari tujuh tahap utama, sampai M07A tablet/mobile dan M07B QA akhir. M01 menyiapkan proyek dan membuktikan instalasi, lockfile, dev server, pemeriksaan kode, test, serta build statis. Setiap milestone memerlukan hasil verifikasi dan review pemilik sebelum lanjut. Publikasi tidak termasuk pekerjaan saat ini; target versi website untuk publikasi kelak tetap v1.0.0.

## Status dan baseline

Disetujui pemilik pada 14 Desember 2026. Milestone-driven Incremental Development menjadi metode implementasi resmi. Perencanaan desain 11/11 dan teknis 11/11 disetujui; angka tersebut tidak menunjukkan penyelesaian coding atau QA. Paket v3.1 adalah baseline perencanaan final; Design Freeze v2.0 dan seluruh panduan sistem yang telah disetujui tetap berlaku. Target website v1.0.0 (bukan versi paket dokumen).

Rujukan utama: [Spesifikasi](spesifikasi_sistem_desain_portofolio.md), [Design Finalization](panduan_design_finalization.md#panduan-design-finalization), [Technology Stack](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture](panduan_project_architecture.md#panduan-project-architecture), [Routing](panduan_project_architecture.md#panduan-routing-system), [Data & Content](panduan_konten_personal_branding.md#panduan-data-content-architecture), [Design System Implementation](panduan_design_finalization.md#panduan-design-system-implementation), [Asset Management](panduan_konten_personal_branding.md#panduan-asset-management), [Contact Integration](panduan_project_architecture.md#panduan-contact-integration), [SEO & Performance](panduan_testing_strategy.md#panduan-seo-performance), [Testing Strategy](panduan_testing_strategy.md#panduan-testing-strategy), [Deployment Strategy](panduan_project_architecture.md#panduan-deployment-strategy).

## Metode dan milestone

### Pembaruan urutan atas permintaan pemilik

Pada 15 Desember 2026, pemilik meminta pengerjaan desktop didahulukan. Tahap 2–6 difokuskan pada implementasi dan review desktop, dengan acuan utama 1440px. Penyempurnaan tablet/mobile menjadi pekerjaan pengembangan terakhir pada Tahap 7A, dilanjutkan QA menyeluruh pada Tahap 7B.

Pada 17 Desember 2026, pemilik membatasi pekerjaan sampai Tahap 7 dan meminta Tahap 8 dihapus. Tahap publikasi dihapus dari urutan, daftar pekerjaan dan pelacakan aktif. Setelah Tahap 7B, berhenti untuk review dan tunggu arahan baru pemilik. Panduan deployment dipertahankan sebagai referensi untuk kemungkinan pekerjaan berikutnya; bukan izin menyiapkan atau menjalankan publikasi. Keputusan desain, stack dan persyaratan kualitas tetap berlaku. Pekerjaan yang belum terverifikasi tetap dicatat terbuka.

Kriteria desktop digunakan untuk review sementara Tahap 2–6. Kriteria tablet/mobile yang tertunda dicatat sebagai belum diverifikasi sampai Tahap 7A. Hasil pengujian yang sudah ada tetap menjadi riwayat. Token, breakpoint, layout responsif, aksesibilitas, dan target akhir V1 mengikuti spesifikasi yang disetujui.

Incremental, modular, quality-first, design-driven, content-driven, release-gated. Setiap milestone memiliki pekerjaan, deliverable, acceptance criteria, dan review. Estimasi tanggal tidak ditetapkan karena kapasitas waktu dan aset belum diketahui. Semua status milestone pada saat baseline disetujui adalah belum selesai; M01 dimulai setelah persetujuan. Catat hasil aktual terpisah dari baseline.

### Ringkasan tahap dan kriteria penerimaan

| Tahap | Hasil dan kriteria utama |
| --- | --- |
| 1. Persiapan proyek | Instalasi dapat diulang dengan lockfile. Pemeriksaan kode, dev server, build statis, dan smoke test awal dibuktikan. |
| 2. Fondasi desain | Token dan komponen mengikuti baseline. State, keyboard, fokus, reduced motion, dan kontras ditinjau. |
| 3. Navigasi | Navigasi, refresh, anchor, riwayat, dan rute bekerja pada build. Respons HTTP 404 diverifikasi pada lingkungan yang relevan. |
| 4. Beranda | Susunan konten sesuai baseline, tanpa overflow atau dekorasi yang menutupi aksi. Draf hanya tampil dalam development. |
| 5. Karya | Galeri dan studi kasus teruji. Karya yang tampil hanya yang sudah dikonfirmasi dan diizinkan pemilik. |
| 6. Kontak dan SEO | Validasi dan status formulir, submission dan inbox, metadata, sitemap, serta batas transfer diperiksa. Uji Formspree nyata ditunda atas arahan pemilik. |
| 7A. Tablet dan HP | Tata letak, menu, fokus, sentuhan, grid 8/4, breakpoint 768/1024 px, reflow 320 px, dan teks 200% diperiksa serta ditinjau pemilik. |
| 7B. QA akhir | Skenario QA, lintas browser, aksesibilitas, review visual, Lighthouse, serta budget diperiksa. Coverage logika inti minimal 80% per metrik. Temuan Critical/High diselesaikan dan hasilnya ditinjau pemilik. |

Detail kriteria tetap mengikuti spesifikasi dan panduan terkait. Verifikasi yang belum dilakukan tetap terbuka. Ringkasan pekerjaan tersisa tersedia di [README proyek](../README.md).

## Dependensi dan prioritas

Urutan aktif adalah M01 -> M02 -> M03 -> (M04 dan M05) -> M06 -> M07A tablet/mobile -> M07B QA akhir -> review pemilik. Pengujian fungsi desktop berjalan sepanjang development. Persiapan konten, aset, akun dan preview dapat dimulai sejak M01. Prioritas P0 mencakup fondasi, navigasi, karya, kontak dan aksesibilitas. P1 mencakup ilustrasi, motion, SEO, optimasi dan konsistensi. P2 mencakup penyempurnaan dekorasi di luar minimum baseline. P3 mencakup tema terang, multilingual, CMS dan fitur setelah V1.

## Workflow dan tanggung jawab

Baca spesifikasi -> acceptance criteria -> branch dan implementasi -> test & review -> persetujuan dan merge -> catat perubahan. Gunakan commit konvensional, changelog untuk perubahan kode; perubahan baseline/scope mengikuti DF-01–DF-08 dan persetujuan pemilik. Pemilik memberi data/izin aset asli, review keputusan dan hasil, mengelola akses GitHub/Formspree/Cloudflare/domain dan menyetujui release. Asisten membantu kode, spesifikasi, persiapan aset, test/debugging dan konfigurasi; akses akun dan hasil test lokal tidak diasumsikan. Tidak ada pekerjaan otomatis di luar sesi yang telah dijalankan.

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
