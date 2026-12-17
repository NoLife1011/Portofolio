# Design Finalization & Design-to-Development Handoff v2.0

## Ringkasan praktis

Design Freeze v2.0 menetapkan desain dan scope V1. Implementasi mengikuti token, layout, komponen, dan motion yang disetujui. Perubahan baseline memerlukan persetujuan pemilik. Aset dan hasil implementasi tetap perlu ditinjau.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status keputusan

Pemilik menyetujui keenam poin Design Finalization: baseline design system, ruang lingkup website versi pertama, rancangan seluruh section desktop/mobile, kebutuhan aset dan konten, handoff, dan aturan perubahan desain. Review arah visual v1.9 tercatat 7/7 sesuai. Design Freeze v2.0 berlaku sebagai baseline spesifikasi; persetujuan rencana bukan bukti bahwa semua frame, aset, implementasi, atau pengujian telah selesai. Tidak ada render Revision 02 baru dalam paket ini.

## Baseline dan rujukan normatif

| Aspek | Keputusan | Dokumen acuan |
| --- | --- | --- |
| Konsep | Neo-Japanese Midnight Bento; Silent Midnight sebagai arahan penyempurnaan | [Spesifikasi](spesifikasi_sistem_desain_portofolio.md), [Visual Mockup v1.9](panduan_visual_mockup.md) |
| Art Direction | Hybrid, Anonymous Character, Subtle Otaku | [Art Direction v1.3](panduan_art_direction.md) |
| Warna | Midnight Blue, #02060E dan #0356C5, token v1.4 | [Color System v1.4](panduan_color_system.md) |
| Tipografi | Cinematic Brush; Knewave, Plus Jakarta Sans, Inter, Yuji Boku opsional | [Typography v1.5](panduan_typography_system.md) |
| Layout | Hybrid Cinematic Bento, grid 12/8/4 | [Layout v1.6](panduan_layout_composition.md) |
| Komponen | Cinematic Minimalist Components | [Component v1.7](panduan_component_design.md) |
| Motion | Midnight Flow, CSS-first, reduced motion | [Motion v1.8](panduan_motion_interaction.md) |
| Identitas dan konten | Farrel R P, Frontend Developer, recruiter, bahasa Indonesia, fakta terkonfirmasi | [Personal Branding](panduan_konten_personal_branding.md) |
| Referensi visual | Hero, showcase, seluruh section dan studi kasus | [Prompt visualisasi](prompt_visualisasi_google_flow.md) |

Versi masing-masing panduan tetap menunjukkan versi keputusan asal. v2.0 adalah versi paket baseline, bukan perubahan token atau penggantian konsep. Detail motif, nama tema, aset, komposisi artistik, dan angka intensitas dekoratif yang sebelumnya opsional tetap opsional. Jika ditemukan konflik antardokumen, catat dan selesaikan dengan pemilik sebelum mengubah baseline; jangan diam-diam mengganti token.

## Scope V1 website

- Beranda: navbar, hero, karya unggulan dengan pemilih preview manual, tentang, keahlian, perjalanan, galeri karya, kontak, footer.
- Halaman detail/studi kasus setiap karya asli yang boleh dipublikasikan, dengan navigasi kembali.
- Desain responsif, menu mobile, keyboard/fokus, reduced motion, validasi formulir dan status pengiriman nyata, serta metadata dasar.
- Placeholder diperbolehkan untuk pengembangan; bagian tanpa data publik disembunyikan. Status ketersediaan, skill, karya, riwayat, metrik, tautan dan kontak tidak boleh direka.
- Di luar scope awal: tema terang, bahasa tambahan, CMS, fitur baru tanpa persetujuan. Tidak wajib menambahkan WebGL atau library motion. Tidak ada aplikasi contoh terpisah.

## Rancangan section dan frame handoff

Matriks berikut adalah spesifikasi tekstual yang menyatukan layout, komponen dan motion yang telah disepakati, bukan hasil render tambahan. Acuan review desktop 1440px dan mobile 390px; grid desktop 12 (>=1024px), tablet 8 (768-1023px), mobile 4 (<768px). Max-width area grid 1280px di dalam padding. Gap/padding/spacing mengikuti [layout v1.6](panduan_layout_composition.md). Pada tablet, susun ulang jika ruang tidak cukup. Mobile tidak sekadar mengecilkan desktop.

| Bagian | Desktop | Mobile | Komponen dan kriteria penerimaan |
| --- | --- | --- | --- |
| Navbar | Floating capsule, nama dan 5 tautan | Nama dan menu ringkas | Navbar, IconButton; menu keyboard, fokus, indikator section aktif, akses ke semua tautan |
| Hero | 7:5 teks/visual, dry brush dan siluet subtil, deep midnight | Nama, peran, deskripsi dan dua CTA dahulu, visual setelahnya bila muat | Section, Button, BrushAccent, AnonymousIllustration; heading/CTA segera terbaca, dekorasi tidak menutupi aksi |
| Karya unggulan | 8:4 preview/thumbnail | Preview di atas pemilih | ProjectShowcase, ProjectThumbnail; pilihan manual, indikator aktif, keyboard; tidak autoplay |
| Tentang | 7:5 narasi/foto | Narasi lalu foto jika tersedia | Editorial Card; siluet bukan foto asli, narasi faktual |
| Keahlian | 4:4:4 kartu kategori | Satu kolom bila sempit | SkillCard, Tag; kemampuan terkonfirmasi saja |
| Perjalanan | Timeline vertikal | Timeline vertikal ringkas | TimelineItem; sembunyikan jika belum ada fakta |
| Karya | Hingga tiga kolom | Satu kolom | ProjectCard; screenshot asli dominan, akses detail dengan keyboard |
| Detail karya | Satu kolom baca terkontrol | Satu kolom responsif | Heading, screenshot dan narasi kontribusi; kembali ke daftar, link valid; minim dekorasi |
| Kontak | 7:5 form/saluran kontak | Form lalu saluran kontak yang tersedia | ContactForm, Input, Textarea, Alert; default/focus/error/loading/success/failure; sukses hanya setelah konfirmasi layanan |
| Footer | Minimal horizontal | Tumpuk bila diperlukan | Footer; hanya tautan valid, ornamen opsional |

Untuk seluruh bagian, ikuti token warna, tipe, shape, timing dan aturan fokus dalam panduan terkait. Frame awal hanya menunjukkan hero, karya unggulan, dan awal Tentang. Frame lanjutan untuk seluruh beranda, detail proyek, navigasi mobile dan state form perlu dibuat/diverifikasi sebelum persetujuan tampilan implementasi. Gunakan brief visual yang tersedia; jangan jadikan mockup sebagai UI interaktif.

## Kebutuhan aset dan konten

| Item | Kebutuhan | Status saat freeze |
| --- | --- | --- |
| Ilustrasi hero | Siluet anonim orisinal/berizin, wajah tidak jelas; versi mobile ringkas | Arah disetujui; aset final belum tersedia |
| Brush / ornamen | Dry brush, bulan/gelombang/grain selektif; makna aksara Jepang diverifikasi | Arah disetujui; aset final belum tersedia |
| Font | Knewave, Plus Jakarta Sans, Inter; Yuji Boku opsional; fallback dan izin | Font pilihan disetujui; rendering dan file font belum diuji |
| Identitas | Nama/peran, deskripsi, foto/avatar jika ada | Nama/peran acuan tersedia; narasi dan foto perlu konfirmasi |
| Karya | Judul, jenis, kontribusi, teknologi, tantangan, solusi, hasil, screenshot, tautan yang boleh dibagikan | Data asli belum tersedia; placeholder pengembangan saja |
| Keahlian dan perjalanan | Skill, riwayat belajar/kerja faktual | Menunggu data pemilik |
| Kontak | Email/tautan sosial asli, Formspree | Provider dipilih; konfigurasi dan data asli belum tersedia |
| Metadata | Judul, deskripsi, favicon, gambar berbagi yang sesuai | Perlu disiapkan saat implementasi |

Catat sumber dan izin setiap aset publik. Jangan memakai karakter franchise atau menyajikan ilustrasi/screenshot rekaan sebagai identitas/karya asli. Aset visual final dapat diperbaiki dalam baseline tanpa mengubah sistem desain.

## Design-to-development handoff

1. Jadikan paket v2.0 sebagai sumber acuan; baca README dan spesifikasi terlebih dahulu, lalu panduan per sistem.
2. React + Tailwind CSS tetap fondasi. Gunakan token CSS/konfigurasi styling sebagai sumber tunggal warna, tipe, spacing, radius dan motion. Jangan menyalin nilai secara acak antarkomponen.
3. Pisahkan UI primitives, layout, komponen portofolio dan dekorasi sesuai panduan komponen. Data profil, navigasi, skill, karya, perjalanan, kontak dan teks UI dipisahkan dari tampilan.
4. Implementasikan kerangka beranda dan studi kasus, menu mobile, pemilih preview manual, formulir serta state-nya; data sementara diberi label. Rahasia layanan tidak berada di frontend.
5. Uji setiap section pada viewport sempit, tablet, desktop, pembesaran teks 200%, keyboard, focus-visible, reduced motion, kontras teks/nonteks, kegagalan form, tautan, dan performa aset. Target WCAG 2.2 AA, bukan klaim kepatuhan sebelum pengujian.
6. Lengkapi aset dan data asli, periksa izin, hapus/sembunyikan placeholder publik, verifikasi form dan tautan, baru lanjut review sebelum deployment.

Pembaruan status teknis v3.0 (14 Desember 2026): pemilik telah menyetujui [Technology Stack v2.1](panduan_technology_stack.md), [Project Architecture v2.2](panduan_project_architecture.md) dan [Routing System v2.3](panduan_routing_system.md) sebagai pelengkap teknis baseline v2.0. Bahasa, build tool, framework routing, strategi rendering, organisasi repository dan URL studi kasus sudah dipilih. [Data & Content Architecture v2.4](panduan_data_content_architecture.md) juga telah disetujui. [Design System Implementation v2.5](panduan_design_system_implementation.md) telah disetujui; [Asset Management v2.6](panduan_asset_management.md) telah disetujui; [Contact Integration v2.7](panduan_contact_integration.md) juga disetujui; [SEO & Performance v2.8](panduan_seo_performance.md) disetujui. [Testing Strategy v2.9](panduan_testing_strategy.md) disetujui, termasuk quality gates. [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui. Aset final, versi paket spesifik, pelaksanaan pengujian, konfigurasi Formspree, akun hosting, domain dan deployment aktual masih terbuka. Belum ada instalasi, implementasi atau pengujian.

## Design Freeze dan perubahan

Pembaruan jadwal disetujui pemilik pada 15 Desember 2026. Pengerjaan dan review desktop didahulukan. Penyempurnaan serta review tablet/mobile dilakukan pada Tahap 7A, sebelum QA akhir dan publikasi. Matriks desain responsif di atas tetap menjadi kriteria akhir V1. Review tahap desktop menggunakan kriteria desktop, sedangkan kriteria responsif yang tertunda dicatat sampai Tahap 7A. Urutan kerja rinci mengikuti roadmap yang diperbarui.

| ID | Ketentuan |
| --- | --- |
| DF-01 | Dokumentasi v2.0 menjadi acuan desain resmi. |
| DF-02 | Identitas visual dan sistem desain tidak diubah tanpa persetujuan pemilik. |
| DF-03 | Penyempurnaan aset dan konten diperbolehkan selama mengikuti spesifikasi. |
| DF-04 | Perbaikan bug, aksesibilitas, dan performa tetap dilakukan. |
| DF-05 | Penambahan fitur di luar scope memerlukan persetujuan. |
| DF-06 | Perubahan penting harus tercatat dalam dokumentasi. |
| DF-07 | Implementasi mengacu pada design tokens, bukan menyalin gambar mockup secara langsung. |
| DF-08 | Konten fiktif dan placeholder tidak dipublikasikan sebagai karya asli. |

Mekanisme usulan perubahan: catat masalah, alasan, dokumen/komponen terdampak, solusi, dampak aksesibilitas/performa dan status persetujuan. Perbaikan yang tidak mengubah baseline dapat berjalan sesuai scope dan dicatat; perubahan konsep, token utama, fitur atau scope harus disetujui pemilik sebelum diterapkan. Aturan administratif ini merupakan penjabaran dari persetujuan freeze.

## Status finalisasi dan pekerjaan terbuka

| Poin | Persetujuan | Penyelesaian teknis |
| --- | --- | --- |
| Baseline design system | Disetujui | Paket dokumentasi tersedia; belum diimplementasikan |
| Scope V1 | Disetujui | Implementasi belum dilakukan |
| Rancangan desktop/mobile | Disetujui sebagai spesifikasi | Matriks section tersedia; frame lengkap dan review aktual belum tersedia |
| Aset dan konten | Kebutuhan disetujui | Aset dan data asli masih diperlukan |
| Handoff | Disetujui | Panduan tekstual tersedia; keputusan arsitektur teknis telah disetujui hingga v3.1 |
| Aturan perubahan | Disetujui | Baseline freeze dicatat |

Progress 11/11 tahap berarti persetujuan perencanaan desain, bukan persentase kesiapan publikasi. Technical Architecture & Development Planning telah dimulai; Technology Stack v2.1, Project Architecture v2.2 dan Routing System v2.3 disetujui; Data & Content Architecture v2.4 juga disetujui; Design System Implementation v2.5 disetujui; Asset Management v2.6 disetujui; Contact Integration v2.7 disetujui; SEO & Performance v2.8 disetujui; Testing Strategy v2.9 disetujui; [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui; [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui (11/11 teknis). Paket v3.1 menjadi baseline perencanaan final; M01 Project Initialization berikutnya. Design Freeze v2.0 tetap berlaku. Versi V1 website hanya dianggap selesai bila seluruh kriteria penerimaan di spesifikasi sistem telah dibuktikan pada implementasi.
