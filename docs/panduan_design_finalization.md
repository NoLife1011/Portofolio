# Panduan desain dan visual

Latar bintang menyambung dari navigasi sampai footer dan dipakai juga pada detail karya serta halaman 404. Beranda memakai planet bercincin, Tentang memakai bulan, Keahlian memakai konstelasi, Karya memakai planet dan sabuk asteroid, dan Kontak memakai nebula serta bintang jatuh statis. Tautan bagian beranda memakai gulir vertikal halus. Parallax dekoratif terbatas 12 px pada desktop yang mendukungnya. Pengaturan reduced motion menonaktifkan kedua gerakan.

**Pembaruan 18 Desember 2026.** Pemilik memilih tema luar angkasa. Arahan ini menggantikan motif Jepang, siluet anonim, dan sapuan kuas pada ilustrasi pembuka dalam panduan sebelumnya. Versi lokal memakai planet biru bercincin, bulan kecil, bintang, dan garis orbit. Area baca memakai latar bintang yang lebih redup. Komposisi masih menunggu tinjauan pemilik. Palet Midnight Blue, tipografi Cinematic Brush, grid, aksesibilitas, dan aturan gerak tetap berlaku.

- [Design Finalization & Design-to-Development Handoff v2.0](#panduan-design-finalization)
- [Panduan Color System & Accessibility v1.4](#panduan-color-system)
- [Panduan Typography System v1.5 — Cinematic Brush](#panduan-typography-system)
- [Panduan Layout & Composition System v1.6](#panduan-layout-composition)
- [Panduan Component Design System v1.7](#panduan-component-design)
- [Panduan Motion & Interaction System v1.8](#panduan-motion-interaction)
- [Art Direction Guidelines v1.3](#panduan-art-direction)
- [Panduan Visual Mockup & Review v1.9](#panduan-visual-mockup)
- [Panduan Visualisasi — Neo-Japanese Midnight Bento (baseline v2.0)](#prompt-visualisasi-google-flow)
- [Design System Implementation v2.5 — Token-driven Styling Architecture](#panduan-design-system-implementation)

<a id="panduan-design-finalization"></a>

## Design Finalization & Design-to-Development Handoff v2.0

### Ringkasan praktis

Design Freeze v2.0 menetapkan desain dan scope V1. Implementasi mengikuti token, layout, komponen, dan motion yang disetujui. Perubahan baseline memerlukan persetujuan pemilik. Aset dan hasil implementasi tetap perlu ditinjau.

### Status keputusan

Pemilik menyetujui keenam poin Design Finalization: baseline design system, ruang lingkup website versi pertama, rancangan seluruh section desktop/mobile, kebutuhan aset dan konten, handoff, dan aturan perubahan desain. Review arah visual v1.9 tercatat 7/7 sesuai. Design Freeze v2.0 berlaku sebagai baseline spesifikasi; persetujuan rencana bukan bukti bahwa semua frame, aset, implementasi, atau pengujian telah selesai. Tidak ada render Revision 02 baru dalam paket ini.

### Baseline dan rujukan normatif

| Aspek | Keputusan | Dokumen acuan |
| --- | --- | --- |
| Konsep | Neo-Japanese Midnight Bento; Silent Midnight sebagai arahan penyempurnaan | [Spesifikasi](spesifikasi_sistem_desain_portofolio.md), [Visual Mockup v1.9](panduan_design_finalization.md#panduan-visual-mockup) |
| Art Direction | Hybrid, Anonymous Character, Subtle Otaku | [Art Direction v1.3](panduan_design_finalization.md#panduan-art-direction) |
| Warna | Midnight Blue, #02060E dan #0356C5, token v1.4 | [Color System v1.4](panduan_design_finalization.md#panduan-color-system) |
| Tipografi | Cinematic Brush; Knewave, Plus Jakarta Sans, Inter, Yuji Boku opsional | [Typography v1.5](panduan_design_finalization.md#panduan-typography-system) |
| Layout | Hybrid Cinematic Bento, grid 12/8/4 | [Layout v1.6](panduan_design_finalization.md#panduan-layout-composition) |
| Komponen | Cinematic Minimalist Components | [Component v1.7](panduan_design_finalization.md#panduan-component-design) |
| Motion | Midnight Flow, CSS-first, reduced motion | [Motion v1.8](panduan_design_finalization.md#panduan-motion-interaction) |
| Identitas dan konten | Farrel R P, Frontend Developer, recruiter, bahasa Indonesia, fakta terkonfirmasi | [Personal Branding](panduan_konten_personal_branding.md#panduan-konten-personal-branding) |
| Referensi visual | Hero, showcase, seluruh section dan studi kasus | [Prompt visualisasi](panduan_design_finalization.md#prompt-visualisasi-google-flow) |

Versi masing-masing panduan tetap menunjukkan versi keputusan asal. v2.0 adalah versi paket baseline, bukan perubahan token atau penggantian konsep. Detail motif, nama tema, aset, komposisi artistik, dan angka intensitas dekoratif yang sebelumnya opsional tetap opsional. Jika ditemukan konflik antardokumen, catat dan selesaikan dengan pemilik sebelum mengubah baseline; jangan diam-diam mengganti token.

### Scope V1 website

- Beranda: navbar, hero, karya unggulan dengan pemilih preview manual, tentang, keahlian, perjalanan, galeri karya, kontak, footer.
- Halaman detail/studi kasus setiap karya asli yang boleh dipublikasikan, dengan navigasi kembali.
- Desain responsif, menu mobile, keyboard/fokus, reduced motion, validasi formulir dan status pengiriman nyata, serta metadata dasar.
- Placeholder diperbolehkan untuk pengembangan; bagian tanpa data publik disembunyikan. Status ketersediaan, skill, karya, riwayat, metrik, tautan dan kontak tidak boleh direka.
- Di luar scope awal: tema terang, bahasa tambahan, CMS, fitur baru tanpa persetujuan. Tidak wajib menambahkan WebGL atau library motion. Tidak ada aplikasi contoh terpisah.

### Rancangan section dan frame handoff

Matriks berikut adalah spesifikasi tekstual yang menyatukan layout, komponen dan motion yang telah disepakati, bukan hasil render tambahan. Acuan review desktop 1440px dan mobile 390px; grid desktop 12 (>=1024px), tablet 8 (768-1023px), mobile 4 (<768px). Max-width area grid 1280px di dalam padding. Gap/padding/spacing mengikuti [layout v1.6](panduan_design_finalization.md#panduan-layout-composition). Pada tablet, susun ulang jika ruang tidak cukup. Mobile tidak sekadar mengecilkan desktop.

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

### Kebutuhan aset dan konten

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

### Design-to-development handoff

1. Jadikan paket v2.0 sebagai sumber acuan; baca README dan spesifikasi terlebih dahulu, lalu panduan per sistem.
2. React + Tailwind CSS tetap fondasi. Gunakan token CSS/konfigurasi styling sebagai sumber tunggal warna, tipe, spacing, radius dan motion. Jangan menyalin nilai secara acak antarkomponen.
3. Pisahkan UI primitives, layout, komponen portofolio dan dekorasi sesuai panduan komponen. Data profil, navigasi, skill, karya, perjalanan, kontak dan teks UI dipisahkan dari tampilan.
4. Implementasikan kerangka beranda dan studi kasus, menu mobile, pemilih preview manual, formulir serta state-nya; data sementara diberi label. Rahasia layanan tidak berada di frontend.
5. Uji setiap section pada viewport sempit, tablet, desktop, pembesaran teks 200%, keyboard, focus-visible, reduced motion, kontras teks/nonteks, kegagalan form, tautan, dan performa aset. Target WCAG 2.2 AA, bukan klaim kepatuhan sebelum pengujian.
6. Lengkapi aset dan data asli, periksa izin, hapus/sembunyikan placeholder publik, verifikasi form dan tautan, baru lanjut review sebelum deployment.

Pembaruan status teknis v3.0 (14 Desember 2026): pemilik telah menyetujui [Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture) dan [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system) sebagai pelengkap teknis baseline v2.0. Bahasa, build tool, framework routing, strategi rendering, organisasi repository dan URL studi kasus sudah dipilih. [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture) juga telah disetujui. [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation) telah disetujui; [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) telah disetujui; [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration) juga disetujui; [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance) disetujui. [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) disetujui, termasuk quality gates. [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui. Aset final, versi paket spesifik, pelaksanaan pengujian, konfigurasi Formspree, akun hosting, domain dan deployment aktual masih terbuka. Belum ada instalasi, implementasi atau pengujian.

### Design Freeze dan perubahan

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

<a id="panduan-color-system"></a>

## Panduan Color System & Accessibility v1.4

### Ringkasan praktis

Gunakan palet Midnight Blue dan token warna yang disetujui. Merah, kuning, dan hijau digunakan untuk status. Periksa kontras teks, tombol, dan fokus pada tampilan sebenarnya.

### Status

Disetujui pemilik pada tahap Color System v1.4. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid, Anonymous Character, intensitas otaku Subtle, bahasa Indonesia, dan target recruiter tetap berlaku. Aturan CS-01–CS-10 berlaku sebagai acuan desain. Proporsi warna adalah panduan estetika, bukan kuota piksel. Validasi di browser dan audit aksesibilitas website belum dilakukan.

### Master palette

| Nama | HEX | Fungsi |
| --- | --- | --- |
| Midnight Black | `#02060E` | Canvas, negative space |
| Deep Navy | `#081322` | Kartu dan permukaan utama |
| Night Slate | `#10233D` | Elevated surface, pill, dropdown |
| Midnight Blue | `#0356C5` | Aksen utama dan CTA |
| Interactive Blue | `#2563EB` | Hover CTA |
| Electric Blue | `#3B82F6` | Ornamen dan aksen, bukan tombol teks putih normal |
| Azure Blue | `#60A5FA` | Highlight pada latar gelap |
| Moonlight Blue | `#93C5FD` | Tautan, aksen lembut |
| Pale Moonlight | `#BFDBFE` | Fokus dan refleksi |
| Snow White | `#F1F5F9` | Teks utama |

Proporsi: 60% canvas/ruang negatif, 30% surface dan struktur, 10% aksen, interaksi dan cahaya. Gunakan warna solid sebagai default. Identitas monokrom biru; warna merah, kuning, hijau hanya untuk status. Palet ungu dan kombinasi neon cyan/merah sebelumnya bukan default.

### Design tokens

Nilai berikut adalah spesifikasi token, bukan implementasi website. Nama token kompatibel dengan spesifikasi sebelumnya; token yang berulang sebagai alias mengacu pada nilai yang sama.

```css
:root {
  --bg-canvas: #02060E;
  --bg-card: #081322;
  --bg-card-elevated: #10233D;
  --bg-pill: #10233D;
  --bg-accent: #0356C5;
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #8294AC;
  --text-link: #93C5FD;
  --text-on-accent: #FFFFFF;
  --text-disabled: #64748B;
  --accent-primary: #0356C5;
  --accent-hover: #2563EB;
  --accent-active: #0848A8;
  --accent-electric: #3B82F6;
  --accent-azure: #60A5FA;
  --accent-soft: #93C5FD;
  --focus-ring: #BFDBFE;
  --border-functional: #52749A;
  --border-subtle: rgba(147, 197, 253, 0.14);
  --border-active: #52749A;
  --bg-disabled: #10233D;
  --status-success: #86EFAC;
  --bg-success: #10291F;
  --status-warning: #FCD34D;
  --bg-warning: #2C2515;
  --status-error: #FCA5A5;
  --bg-error: #301C24;
  --status-info: #93C5FD;
  --bg-info: #10233D;
  --gradient-midnight: linear-gradient(135deg, #02060E 0%, #0356C5 100%);
  --gradient-glow: radial-gradient(ellipse at 70% 30%, #0356C5 0%, #10233D 50%, #02060E 100%);
  --gradient-surface: linear-gradient(180deg, #10233D 0%, #081322 100%);
  --gradient-lunar: linear-gradient(135deg, #93C5FD 0%, #0356C5 50%, #02060E 100%);
}
```

`--border-subtle` dipakai hanya sebagai dekorasi. `--border-active` diselaraskan dengan border fungsional untuk batas komponen, bukan pengganti focus ring. Nama token baru, nilai alias, dan sudut/posisi CSS gradien merupakan normalisasi dokumentasi dari simulasi warna yang telah disetujui, bukan perubahan palet atau layout final.

### Interaksi

| State CTA | Background | Teks | Batas / indikator |
| --- | --- | --- | --- |
| Default | `#0356C5` | `#FFFFFF` | `#52749A` bila batas diperlukan |
| Hover | `#2563EB` | `#FFFFFF` | Batas tetap terlihat |
| Active | `#0848A8` | `#FFFFFF` | Batas tetap terlihat |
| Focus-visible | Sesuai state | Sesuai state | Ring `#BFDBFE`, rekomendasi awal 2px dengan offset 2px |
| Disabled | `#10233D` | `#64748B` | Tidak interaktif secara semantik |

CTA biru di atas surface navy/elevated memerlukan batas yang kontras terhadap permukaan luar jika batas dibutuhkan untuk mengenali kontrol. Border fungsional mencapai setidaknya 3:1 terhadap tiga permukaan gelap utama, tetapi tidak otomatis memenuhi kontras terhadap setiap gradien. Uji semua sisi batas yang relevan dan gunakan zona gelap solid di belakang kontrol bila perlu. Ring fokus tidak boleh terpotong, tertutup atau tertukar dengan hover. Jangan menggunakan warna saja untuk menyatakan state. Teks disabled hanya untuk kontrol yang benar-benar tidak aktif; informasi penting tetap terbaca.

### Gradient system

| Nama | Token | Penerapan |
| --- | --- | --- |
| Midnight Signature | `--gradient-midnight` | Hero dan identitas utama |
| Midnight Glow | `--gradient-glow` | Cahaya abstrak, atmosfer |
| Silent Surface | `--gradient-surface` | Kartu tertentu dan kontak |
| Lunar Reflection | `--gradient-lunar` | Ilustrasi dan ornamen |

Hindari gradien pada semua kartu. Letakkan teks sekunder/muted dan CTA di area gelap yang lolos kontras atau tambahkan backing solid. Periksa titik kontras terendah pada seluruh area teks, termasuk gambar, overlay dan state animasi. Jangan menaruh teks di atas lunar reflection tanpa pengujian.

### Semantic colors

| Status | Teks/ikon | Surface | Contoh |
| --- | --- | --- | --- |
| Success | `#86EFAC` | `#10291F` | Pesan berhasil dikirim |
| Warning | `#FCD34D` | `#2C2515` | Periksa kembali informasi |
| Error | `#FCA5A5` | `#301C24` | Pesan belum terkirim |
| Information | `#93C5FD` | `#10233D` | Sedang mengirim pesan |

Status harus memiliki label yang dapat dipahami, bukan hanya perubahan warna. Pada formulir, hubungkan error ke field terkait dan sampaikan perubahan status secara aksesibel. Sukses hanya muncul setelah layanan mengonfirmasi pengiriman.

### Contrast testing

Target WCAG 2.2 AA: 4.5:1 untuk teks biasa, 3:1 untuk teks besar (minimal 18pt regular atau 14pt bold), serta 3:1 untuk informasi visual nonteks yang diperlukan untuk mengenali komponen/state. Kontrol yang benar-benar inactive memiliki pengecualian. Referensi: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), khususnya SC 1.4.1, 1.4.3, 1.4.11, 2.4.7 dan 2.4.11. Rasio dihitung dari luminansi relatif sRGB: (L terang + 0.05) / (L gelap + 0.05); keputusan lulus memakai nilai sebelum pembulatan.

| Penggunaan | Foreground | Background | Rasio | Evaluasi |
| --- | --- | --- | ---: | --- |
| Teks utama | `#F1F5F9` | `#02060E` | 18.52:1 | Lulus (4.5:1) |
| Teks sekunder | `#94A3B8` | `#081322` | 7.27:1 | Lulus (4.5:1) |
| Teks muted | `#8294AC` | `#10233D` | 5.10:1 | Lulus (4.5:1) |
| Teks tombol utama | `#FFFFFF` | `#0356C5` | 6.69:1 | Lulus (4.5:1) |
| Teks hover | `#FFFFFF` | `#2563EB` | 5.17:1 | Lulus (4.5:1) |
| Teks active | `#FFFFFF` | `#0848A8` | 8.39:1 | Lulus (4.5:1) |
| Tautan | `#93C5FD` | `#10233D` | 8.76:1 | Lulus (4.5:1) |
| Teks putih pada Electric Blue | `#FFFFFF` | `#3B82F6` | 3.68:1 | Tidak lulus (4.5:1) |
| Teks sekunder pada Midnight Blue | `#94A3B8` | `#0356C5` | 2.61:1 | Tidak lulus (4.5:1) |
| Border terhadap canvas | `#52749A` | `#02060E` | 4.18:1 | Lulus (3:1) |
| Border terhadap kartu | `#52749A` | `#081322` | 3.84:1 | Lulus (3:1) |
| Border terhadap elevated | `#52749A` | `#10233D` | 3.25:1 | Lulus (3:1) |
| Isi CTA terhadap kartu (tanpa batas) | `#0356C5` | `#081322` | 2.79:1 | Tidak lulus (3:1) |
| Isi CTA terhadap elevated (tanpa batas) | `#0356C5` | `#10233D` | 2.36:1 | Tidak lulus (3:1) |
| Ring terhadap biru utama | `#BFDBFE` | `#0356C5` | 4.70:1 | Lulus (3:1) |
| Success | `#86EFAC` | `#10291F` | 11.01:1 | Lulus (4.5:1) |
| Warning | `#FCD34D` | `#2C2515` | 10.53:1 | Lulus (4.5:1) |
| Error | `#FCA5A5` | `#301C24` | 8.40:1 | Lulus (4.5:1) |
| Information | `#93C5FD` | `#10233D` | 8.76:1 | Lulus (4.5:1) |

Kontras pasangan solid bukan sertifikasi atau audit website. Saat implementasi, periksa warna hasil komposit, seluruh state, fokus keyboard, ukuran teks, pembesaran, reflow, dan pesan status. Tautan dalam paragraf perlu pembeda nonwarna (misalnya underline). Warna muted tidak digunakan pada ujung gradien yang terang tanpa permukaan pendukung.

### Color System Rules

| ID | Peraturan |
| --- | --- |
| CS-01 | Midnight Blue menjadi identitas warna utama. |
| CS-02 | Menggunakan semantic design tokens secara konsisten. |
| CS-03 | Mengutamakan pendekatan monochromatic blue. |
| CS-04 | Menggunakan proporsi 60:30:10 sebagai panduan. |
| CS-05 | Gradient hanya digunakan pada area terpilih. |
| CS-06 | Tidak menggunakan efek neon secara berlebihan. |
| CS-07 | Warna status tidak digunakan sebagai dekorasi. |
| CS-08 | Menargetkan standar aksesibilitas WCAG 2.2 AA. |
| CS-09 | Setiap komponen interaktif memiliki state warna yang jelas. |
| CS-10 | Warna tidak menjadi satu-satunya indikator informasi. |

<a id="panduan-typography-system"></a>

## Panduan Typography System v1.5 — Cinematic Brush

### Ringkasan praktis

Gunakan Plus Jakarta Sans untuk heading, Inter untuk isi dan kontrol, serta Knewave untuk aksen artistik. Yuji Boku bersifat opsional. Ikuti ukuran responsif dan spacing yang disetujui.

### Status dan ruang lingkup

Disetujui oleh pemilik setelah eksplorasi tiga referensi tipografi. Referensi terakhir dengan sapuan kuas ekspresif menjadi arah utama; bukan Hybrid Cinematic Typography yang menggabungkan ketiga referensi. Font asli poster tidak teridentifikasi. Pemilihan Knewave, Plus Jakarta Sans, Inter, dan Yuji Boku opsional merupakan adaptasi yang telah disetujui, bukan klaim bahwa font tersebut identik dengan referensi.

Konsep Neo-Japanese Midnight Bento, Color System v1.4, Hybrid Art Direction, Anonymous Character, intensitas otaku Subtle, bahasa Indonesia, dan target recruiter tetap berlaku. Belum ada implementasi atau audit browser. Layout & Composition v1.6 telah disetujui; gunakan [panduan layout](panduan_design_finalization.md#panduan-layout-composition) untuk breakpoint dan ruang konten.

### Font family dan peran

| Peran | Font | Weight | Penggunaan |
| --- | --- | --- | --- |
| Expressive | Knewave | 400 | Teks artistik, terutama hero; tidak menyampaikan informasi penting secara tunggal |
| Display | Plus Jakarta Sans | 600–800 | Nama, heading informatif, judul section dan proyek |
| Functional | Inter | 400–600 | Paragraf, navigasi, label, tombol, formulir dan detail proyek |
| Cultural (opsional) | Yuji Boku | 400 | Aksara Jepang dekoratif, makna harus diperiksa |

Rujukan spesimen: [Knewave](https://fonts.google.com/specimen/Knewave), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Inter](https://fonts.google.com/specimen/Inter), [Yuji Boku](https://fonts.google.com/specimen/Yuji+Boku). Water Brush sempat dieksplorasi, tetapi bukan font default yang disetujui. Jangan menyalin karakter atau grafis franchise sebagai aset portofolio.

### Hierarki responsif

| Elemen | Font | Desktop | Mobile | Weight acuan |
| --- | --- | --- | --- | --- |
| Artistic display | Knewave | 80–112px | 40–56px | 400 |
| Hero heading | Plus Jakarta Sans | 52px | 34px | 700 |
| Page heading | Plus Jakarta Sans | 40px | 28px | 700 |
| Section heading | Plus Jakarta Sans | 32px | 24px | 700 |
| Card heading | Plus Jakarta Sans | 20px | 18px | 600 |
| Body | Inter | 16px | 16px | 400 |
| Navigation | Inter | 14px | 16px | 500 |
| Button | Inter | 14px | 14px | 600 |
| Caption | Inter | 12px | 12px | 400 |
| Tag | Inter | 12px | 12px | 500 |
| Form input | Inter | 16px | 16px | 400 |
| Japanese accent (opsional) | Yuji Boku | 32–64px | 20–32px | 400 |

Gunakan satuan relatif rem (acuan 16px pada root default). Angka merupakan ukuran acuan desain, bukan batas pembesaran pengguna. Ukuran tag, input, dan weight rinci yang belum dituliskan dalam usulan terakhir dipertahankan sebagai acuan dari spesifikasi sebelumnya. Sesuaikan pembungkusan dan ruang tersedia; tidak boleh memotong informasi atau menyebabkan overflow.

### Spacing

| Elemen | Line height | Letter spacing |
| --- | --- | --- |
| Brush typography | 1.10 | Normal |
| Hero heading | 1.15 | -0.035em |
| Section heading | 1.25 | -0.025em |
| Card heading | 1.35 | -0.015em |
| Body text | 1.65 | Normal |
| Button | 1.40 | Normal |
| Editorial label | 1.50 | +0.10em |
| Japanese accent | 1.50 | Normal |

### Design tokens

Contoh CSS yang disetujui sebagai titik awal, bukan implementasi. Interpolasi clamp mengikuti lebar viewport; pada breakpoint layout v1.6, sesuaikan dengan rentang ukuran acuan di atas, khususnya artistic display pada mobile dan desktop. Jangan memaksa satu baris apabila ruang tidak cukup.

```css
:root {
  --font-expressive: "Knewave", cursive;
  --font-display: "Plus Jakarta Sans", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-japanese: "Yuji Boku", serif;

  --text-artistic: clamp(2.5rem, 7vw, 7rem);
  --text-hero: clamp(2.125rem, 4vw, 3.25rem);
  --text-heading: clamp(1.5rem, 3vw, 2rem);
  --text-body: 1rem;
  --text-caption: 0.75rem;

  --leading-heading: 1.15;
  --leading-body: 1.65;
}
```

### Komposisi dan intensitas artistik

Teks brush membangun first impression pada hero. Nama, peran Frontend Developer, deskripsi dan CTA tetap menggunakan tipografi informatif. Lapisan teks dekoratif boleh berinteraksi dengan siluet dan motif abstrak, tetapi tidak boleh menutupi informasi, kontrol atau screenshot. Contoh kata “Midnight” dan “creation” adalah eksplorasi dekoratif, bukan slogan atau klaim final. Aksara Jepang bersifat opsional; label dan informasi utama tetap berbahasa Indonesia.

| Bagian | Intensitas dekoratif acuan |
| --- | ---: |
| Hero | 90% |
| Karya unggulan | 25% |
| Tentang | 20% |
| Keahlian | 0% |
| Perjalanan | 10% |
| Daftar karya | 10% |
| Detail karya | 0% |
| Kontak | 20% |
| Footer | 10% |

Angka hanya menggambarkan bobot ekspresi artistik, bukan persentase jumlah teks, luas layar, atau kewajiban membuat aset di semua bagian. Detail letak dan motif belum final.

### Aturan TS-01–TS-12

| ID | Aturan |
| --- | --- |
| TS-01 | Cinematic Brush menjadi identitas artistik tipografi. |
| TS-02 | Knewave digunakan untuk teks dekoratif berukuran besar. |
| TS-03 | Plus Jakarta Sans digunakan untuk heading informatif. |
| TS-04 | Inter digunakan untuk konten dan antarmuka. |
| TS-05 | Yuji Boku bersifat opsional untuk aksara Jepang. |
| TS-06 | Mengizinkan komposisi teks abstrak dan berlapis. |
| TS-07 | Ilustrasi tidak boleh menutupi informasi penting. |
| TS-08 | Efek brush dibatasi pada area artistik. |
| TS-09 | Mengikuti Color System v1.4. |
| TS-10 | Mendukung pembesaran teks hingga 200% tanpa kehilangan fungsi. |
| TS-11 | Mengoptimalkan pemuatan font dan menyediakan fallback. |
| TS-12 | Mengutamakan aset tipografi orisinal atau berizin. |

### Pemeriksaan implementasi (belum dilakukan)

- Gunakan heading HTML semantik; teks dekoratif duplikat dapat disembunyikan dari pembaca layar. Konten bermakna tidak disembunyikan.
- Uji font sebenarnya, fallback, wrapping, pembesaran 200%, viewport sempit, kontras teks dan kontrol sesuai Color System, serta ketiadaan overlap pada informasi penting.
- Muat hanya keluarga dan weight yang digunakan; Yuji Boku tidak wajib dimuat bila tidak ada aksara Jepang. Periksa lisensi, optimasi aset dan pergeseran tata letak ketika font dimuat.
- Uji preferensi pengguna, termasuk pengurangan animasi. Brush reveal hanya dekoratif dan mengikuti [Motion & Interaction v1.8](panduan_design_finalization.md#panduan-motion-interaction). Heading informatif tetap tersedia sejak awal. Jangan menyatakan lulus audit WCAG sebelum pengujian nyata.
- Mockup adalah referensi, bukan bukti karya asli atau aset final.

<a id="panduan-layout-composition"></a>

## Panduan Layout & Composition System v1.6

### Ringkasan praktis

Gunakan grid 12 kolom pada desktop, 8 pada tablet, dan 4 pada mobile. Breakpoint utama 768 dan 1024 px, dengan lebar konten maksimal 1280 px. Susun informasi mobile sesuai prioritas.

### Status dan ruang lingkup

Disetujui oleh pemilik. Arah layout: **Hybrid Cinematic Bento**, menggabungkan komposisi sinematik dan editorial pada bagian artistik dengan struktur modular Bento untuk konten profesional. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid / Anonymous Character / Subtle, Color System v1.4 dan Cinematic Brush Typography v1.5 tetap berlaku. React + Tailwind CSS, bahasa Indonesia, audiens recruiter, dan ruang lingkup konten tidak berubah. Wireframe sebelumnya adalah studi komposisi, bukan desain final atau aset yang wajib dibuat.

### Prinsip komposisi

- Asymmetric grid: variasikan span dan ukuran panel sesuai prioritas isi, bukan sekadar dekorasi.
- Layered composition: ilustrasi, cahaya, bentuk abstrak dan tipografi brush boleh berlapis selama informasi dan kontrol tetap terbaca serta dapat dioperasikan.
- Negative space: ruang kosong memisahkan informasi dan memberi fokus pada karya.
- Visual rhythm: variasikan skala dan jenis komposisi sepanjang halaman. Tidak semua section harus berupa bento card.
- Hero paling ekspresif; bagian karya dan studi kasus lebih tenang dan informatif.

### Grid responsif

| Parameter | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Breakpoint (lebar viewport) | ≥1024px | 768–1023px | <768px |
| Grid | 12 kolom | 8 kolom | 4 kolom |
| Grid gap | 24px | 20px | 16px |
| Page padding (per sisi) | 48px | 32px | 20px |
| Section spacing | 96px | 72px | 56px |
| Card padding | 24px | 20px | 16px |

Acuan lebar konten desktop maksimal 1280px. Untuk menghindari ambiguitas implementasi, perlakukan 1280px sebagai batas area grid konten di dalam padding luar halaman; konten menyesuaikan ruang tersedia dan berada di tengah. Background artistik dapat memenuhi viewport. Definisi batas area konten ini merupakan normalisasi teknis awal, bukan perubahan arah visual. Gunakan grid fleksibel; kolom tidak boleh membuat isi meluber. Tablet dapat memakai dua kolom jika cukup ruang, dan mobile menumpuk konten. Ukuran acuan bukan alasan mengunci tinggi atau lebar konten saat teks diperbesar.

### Spacing system

Skala berbasis 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Nilai 20, 28, 56, dan 72px serta nilai responsif yang ditetapkan di atas juga sah sebagai kelipatan 4px. Gunakan jarak kecil untuk elemen terkait dalam kartu, jarak lebih besar untuk pemisahan section. Ukuran fisik mengikuti preferensi teks dan ruang tersedia bila diperlukan.

### Master layout dan urutan konten

| Bagian | Desktop (12 kolom) | Tablet/mobile dan catatan |
| --- | --- | --- |
| Navbar | Floating capsule navigation | Menu ringkas bila ruang tidak cukup; akses keyboard tetap tersedia |
| Hero | Cinematic asymmetric 7:5 (teks/visual) | Tablet 4:4 jika muat, mobile teks + CTA dahulu lalu visual; dekorasi dapat disederhanakan |
| Karya unggulan | Interactive showcase 8:4 (preview/thumbnail) | Preview di atas daftar pemilih ketika ruang sempit; seluruh pilihan tetap dapat diakses |
| Tentang | Editorial split 7:5 (narasi/foto atau avatar) | Susun ulang bila sempit; foto asli menunggu aset, karakter anonim bukan foto pemilik |
| Keahlian | Modular grid 4:4:4 | Dua atau satu kolom sesuai ruang; kategori mengikuti data asli |
| Perjalanan | Vertical timeline | Alur vertikal, hanya pengalaman/perjalanan yang terkonfirmasi |
| Karya | Galeri hingga tiga kolom | Dua jika cukup ruang di tablet, satu di mobile; gambar asli tetap dominan |
| Kontak | Split 7:5 (formulir/saluran kontak) | Susun vertikal bila sempit, label dan aksi tetap jelas |
| Footer | Minimal horizontal | Tumpuk bila ruang sempit |
| Halaman detail karya (terpisah) | Satu kolom utama dengan lebar baca terkontrol | Navigasi kembali, narasi dan screenshot responsif; tanpa ornamen dominan |

Urutan DOM mengikuti alur informasi dan fokus keyboard. Visual artistik murni tidak mengambil fokus. Data sementara hanya dipakai selama pengembangan; sembunyikan bagian publik yang belum memiliki data asli. Jangan menambahkan navigasi atau fitur baru di luar scope yang disepakati. Pembagian tablet selain hero adalah pedoman adaptasi, bukan ukuran panel final.

### Shape system

| Radius | Fungsi |
| --- | --- |
| 0px | Garis editorial dan dekorasi abstrak |
| 8px | Thumbnail dan elemen kecil |
| 16–20px | Kartu proyek |
| 24–28px | Kontainer besar |
| Full / pill | Tombol, tag dan navigasi tertentu |

Radius komponen individual, ukuran kontrol, dan varian mengikuti [Component Design System v1.7](panduan_design_finalization.md#panduan-component-design) yang telah disetujui. Jangan memotong indikator fokus, isi, atau interaksi untuk memaksakan radius.

### Aturan LC-01–LC-12

| ID | Aturan |
| --- | --- |
| LC-01 | Menggunakan Hybrid Cinematic Bento. |
| LC-02 | Menggunakan grid responsif 12–8–4. |
| LC-03 | Komposisi asimetris harus memiliki keseimbangan visual. |
| LC-04 | Tidak memaksakan semua section menggunakan Bento. |
| LC-05 | Hero menjadi area paling ekspresif. |
| LC-06 | Screenshot karya menjadi fokus utama showcase. |
| LC-07 | Menggunakan negative space secara konsisten. |
| LC-08 | Dekorasi tidak menutupi konten dan kontrol. |
| LC-09 | Tidak menggunakan horizontal scroll sebagai navigasi utama. |
| LC-10 | Menjaga urutan baca dan fokus keyboard. |
| LC-11 | Mengikuti Color System dan Typography System. |
| LC-12 | Mendukung responsivitas dan pembesaran teks. |

### Pemeriksaan implementasi (belum dilakukan)

- Uji viewport sempit (termasuk 320 CSS px), batas breakpoint, desktop lebar, dan pembesaran teks 200%; jangan memotong atau membuat overflow horizontal pada konten utama.
- Uji menu mobile, kontrol thumbnail, urutan fokus dan CTA, pembungkusan teks, kontras di atas gradien, serta pengurangan animasi.
- Jangan membalik urutan visual dan DOM secara tidak logis; konten utama dan kontrol tetap dapat dioperasikan tanpa mengandalkan hover.
- Periksa layout dengan konten proyek yang benar-benar tersedia, gambar dengan berbagai rasio, teks panjang, serta state kosong dan error. Placeholder tidak menjadi klaim pengalaman nyata.
- Belum ada implementasi, mockup final atau audit aksesibilitas. Component Design System v1.7 telah disetujui; [Motion & Interaction v1.8](panduan_design_finalization.md#panduan-motion-interaction) telah disetujui. Dekorasi dan animasi tidak boleh mengubah urutan baca, menyebabkan layout shift, atau menutupi kontrol.

Rujukan internal: [spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_design_finalization.md#panduan-art-direction), [Color System](panduan_design_finalization.md#panduan-color-system), [Typography System](panduan_design_finalization.md#panduan-typography-system), [panduan konten](panduan_konten_personal_branding.md#panduan-konten-personal-branding), dan [prompt visualisasi](panduan_design_finalization.md#prompt-visualisasi-google-flow).

<a id="panduan-component-design"></a>

## Panduan Component Design System v1.7

### Ringkasan praktis

Buat komponen yang bisa dipakai ulang dengan gaya Cinematic Minimalist. Tombol, kartu, navigasi, preview, dan formulir perlu mendukung keyboard, fokus terlihat, dan state yang jelas. Target area sentuh 44 × 44 px.

### Status dan ruang lingkup

Disetujui oleh pemilik. **Cinematic Minimalist Components** menggabungkan Soft Bento sebagai dasar fungsional, Editorial sebagai struktur informasi, dan Cinematic sebagai aksen artistik selektif. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid / Anonymous Character / Subtle, Color System v1.4, Cinematic Brush Typography v1.5, Hybrid Cinematic Bento v1.6, React + Tailwind CSS, audiens recruiter, serta bahasa Indonesia tetap berlaku. Contoh komponen adalah spesifikasi desain, bukan implementasi atau data proyek nyata. [Motion & Interaction v1.8](panduan_design_finalization.md#panduan-motion-interaction) telah disetujui dan mengatur durasi, easing, serta perilaku gerakan.

### Button system

| Varian | Penggunaan | Tampilan |
| --- | --- | --- |
| Primary | CTA utama | `--accent-primary`, teks `--text-on-accent`, border fungsional bila diperlukan |
| Secondary | Aksi pendukung | `--bg-card`, `--text-primary`, `--border-functional` |
| Ghost | Tautan dan navigasi ringan | Transparan, `--text-link`, pembeda nonwarna sesuai konteks |
| IconButton | Menu, kembali, tautan eksternal, kontrol ringkas | Surface navy, ikon yang jelas, nama aksesibel |

| Properti | Nilai acuan |
| --- | --- |
| Tinggi tombol | Minimal 44px; CTA besar minimal 52px |
| Padding horizontal | 16–24px |
| Radius | Full/pill untuk tombol teks; IconButton dapat memakai radius medium |
| Tipografi | Inter 600, 14px |
| Focus-visible | Ring 2px `#BFDBFE` dengan offset 2px; tidak terpotong |
| Ikon | 18–20px |
| Area sentuh | Target desain minimal 44 × 44px untuk kontrol mandiri |

State primary mengikuti [Color System v1.4](panduan_design_finalization.md#panduan-color-system): default #0356C5, hover #2563EB, active #0848A8, focus-visible #BFDBFE, disabled #10233D dengan teks #64748B. Loading menampilkan label status dan indikator bila perlu; blokir pengiriman ganda selama proses. Fokus keyboard tidak boleh bergantung pada animasi, hover atau warna saja. Gunakan elemen link untuk navigasi dan button untuk aksi. Kontrol tanpa tujuan nyata tidak boleh menjadi tautan palsu; sembunyikan atau nyatakan tidak tersedia. Ukuran acuan adalah minimum, bukan tinggi tetap; kontrol dapat membesar saat teks diperbesar. Uji batas terhadap permukaan nyata; border dekoratif tidak menggantikan border fungsional.

### Card system

| Varian | Radius | Surface | Peran |
| --- | --- | --- | --- |
| ProjectCard | 20px | `--bg-card` | Screenshot, nama proyek, ringkasan, tautan detail jika tersedia |
| SkillCard | 16px | `--bg-card` | Kategori keahlian terkonfirmasi dan tag |
| EditorialCard | 24px | Navy solid atau transparan | Narasi profil, konten editorial |
| AtmosphericCard | 28px | Midnight gradient | Ilustrasi dan aksen artistik, bukan informasi penting |
| ProjectThumbnail | 8px | `--bg-card-elevated` | Pemilih preview |

Padding mengikuti layout v1.6: 24/20/16px untuk desktop/tablet/mobile. Kartu informatif tidak diberi hover yang mengesankan dapat diklik. Kartu interaktif mengikuti spesifikasi awal: naik maksimal 4px dan perubahan border sekitar 250ms jika preferensi motion mengizinkan; motion detail mengikuti panduan v1.8. Jangan menutupi focus ring dengan overflow dekoratif. Hindari nesting kontrol interaktif, dan jangan menjadikan screenshot seluruhnya tautan jika menimbulkan konflik dengan tombol lain.

### Navigation system

Floating capsule pada desktop; nama personal, Beranda, Tentang, Keahlian, Karya, Kontak. Surface gelap dan border lembut, glass opsional jika kontras terjaga. Menu mobile ringkas, dapat dibuka dan ditutup dengan kontrol bernama, keyboard dan Escape; fokus kembali ke pemicu ketika menu overlay ditutup. Bila menu memakai dialog modal, terapkan manajemen fokus yang sesuai. Indikator aktif tidak hanya warna (misalnya teks/garis dan aria-current yang tepat). Navigasi dan fokus tidak tertutup navbar. Label antarmuka bahasa Indonesia; tidak menambahkan tujuan di luar scope.

### Featured project selector

Preview utama mengikuti komposisi 8:4 desktop dari layout v1.6; daftar thumbnail berada di bawah preview pada layar sempit. Thumbnail berupa tombol bernama dengan status pilihan yang dapat dipahami pembaca layar (misalnya aria-pressed untuk pola toggle). Tampilkan penanda pilihan selain warna, dan pertahankan fokus pada pemilih setelah mengganti preview. Rasio preview konsisten, gambar tidak memicu layout shift, tanpa pergantian otomatis secara default. Jumlah preview mengikuti karya nyata; tiga slot hanya placeholder pengembangan. Tidak menggunakan demo, repo, screenshot atau metrik rekaan sebagai fakta. Konten kosong atau belum siap disembunyikan saat publikasi.

### Form system

| Properti | Nilai acuan |
| --- | --- |
| Input | Tinggi minimal 48px |
| Textarea | Tinggi minimal 120px |
| Radius | 12px |
| Tipografi | Inter 400, 16px |
| Background | `--bg-canvas` |
| Border | `--border-functional` |
| Focus | `--focus-ring`, indikator terlihat |
| Error | `--status-error` disertai pesan teks dan indikator yang jelas |
| Success | `--status-success` dan pesan setelah layanan mengonfirmasi pengiriman |

Field Nama, Email, Pesan; label terhubung ke input, bukan hanya placeholder. Status default, focus, invalid, mengirim, berhasil, gagal. Kaitkan pesan error ke field yang relevan dan sampaikan status asinkron secara aksesibel; jangan menghapus isi saat pengiriman gagal. Validasi dan pengiriman harus diuji dengan layanan yang dipilih kemudian. Jangan menyimpan kredensial rahasia pada frontend.

### Decorative components dan iconography

- BrushAccent: teks brush Knewave atau sapuan orisinal sebagai dekorasi, terutama hero; bukan satu-satunya penyampai informasi.
- LunarOrnament: bulan atau lingkaran abstrak bernuansa malam.
- AbstractFluid: bentuk organik dan garis mengalir, tidak mengganggu fokus atau baca.
- JapaneseAccent: aksara Jepang opsional (Yuji Boku), makna terverifikasi; tidak menggantikan label Indonesia.
- AnonymousIllustration: siluet anonim orisinal, bukan foto pemilik dan bukan karakter franchise.
- Lucide Icons sebagai kandidat yang disetujui untuk ikon outline; acuan ukuran 16, 20 dan 24px. Logo teknologi/brand menggunakan aset yang diizinkan. Ikon dekoratif tidak diumumkan oleh pembaca layar; ikon kontrol memiliki nama aksesibel. Jangan mengandalkan ikon atau warna saja untuk pesan penting. Versi dependensi dan aset final ditentukan pada implementasi.

### Arsitektur komponen React

| Kelompok | Komponen acuan |
| --- | --- |
| UI Primitives | Button, IconButton, Card, Input, Textarea, Tag, Alert |
| Layout Components | Container, Section, BentoGrid, SectionHeading, Navbar, Footer |
| Portfolio Components | ProjectCard, ProjectShowcase, ProjectThumbnail, SkillCard, TimelineItem, ContactForm |
| Decorative Components | BrushAccent, LunarOrnament, AbstractFluid, JapaneseAccent, AnonymousIllustration |

Nama dan pemisahan di atas adalah peta tanggung jawab, bukan kewajiban membuat abstraksi yang tidak digunakan. Gunakan token bersama dan pisahkan data dari tampilan. Tambahkan dependensi hanya jika dibutuhkan; dekorasi bisa diganti atau disederhanakan tanpa mengubah fungsi utama. React dan Tailwind CSS tetap menjadi fondasi.

### Aturan CD-01–CD-14

| ID | Aturan |
| --- | --- |
| CD-01 | Menggunakan Cinematic Minimalist Components. |
| CD-02 | Seluruh komponen mengikuti design tokens. |
| CD-03 | Komponen memiliki fungsi dan tanggung jawab yang jelas. |
| CD-04 | Mengutamakan reusable components. |
| CD-05 | Komponen interaktif memiliki state yang jelas. |
| CD-06 | Menghindari glow dan gradient berlebihan. |
| CD-07 | Menggunakan brush hanya sebagai aksen artistik. |
| CD-08 | Mengutamakan area sentuh minimal 44×44px untuk kontrol. |
| CD-09 | Mendukung navigasi keyboard dan focus-visible. |
| CD-10 | Ornamen tidak menghalangi konten dan interaksi. |
| CD-11 | Status tidak disampaikan melalui warna saja. |
| CD-12 | Menghindari komponen dan dependensi yang tidak diperlukan. |
| CD-13 | Mendukung responsivitas dan pembesaran teks. |
| CD-14 | Konten dan karya asli tetap menjadi prioritas. |

### Integrasi Motion & Interaction v1.8

Gunakan 120ms untuk perubahan warna tombol, 250ms untuk hover kartu interaktif dan crossfade preview, 180ms untuk pemilih thumbnail, ikon dan menu mobile, serta 0ms untuk indikator fokus. Preview tidak otomatis berganti; pilihan manual tidak tertunda oleh transisi. Tidak ada gerakan pada kartu informatif yang memberi kesan dapat diklik. Reduced motion mempertahankan state tanpa perpindahan dekoratif. Ikuti [panduan motion](panduan_design_finalization.md#panduan-motion-interaction).

### Pemeriksaan implementasi (belum dilakukan)

- Uji seluruh varian tombol dan state termasuk loading, error, disabled, focus-visible serta kontras pada surface solid dan gradien.
- Uji menu mobile, navigasi, preview dengan keyboard/sentuhan, fokus yang tidak hilang, nama kontrol, pengumuman status, dan pembesaran teks 200%.
- Uji validasi formulir, kegagalan layanan, pengiriman ganda dan konfirmasi sukses nyata.
- Periksa area sentuh, reflow, placeholder, aset berizin, dan preferensi pengurangan animasi. Target WCAG 2.2 AA tetap berlaku; belum ada audit website.

Rujukan: [Spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_design_finalization.md#panduan-art-direction), [Color System](panduan_design_finalization.md#panduan-color-system), [Typography System](panduan_design_finalization.md#panduan-typography-system), [Layout & Composition](panduan_design_finalization.md#panduan-layout-composition), [Personal Branding](panduan_konten_personal_branding.md#panduan-konten-personal-branding), [Panduan visualisasi](panduan_design_finalization.md#prompt-visualisasi-google-flow).

<a id="panduan-motion-interaction"></a>

## Panduan Motion & Interaction System v1.8

### Ringkasan praktis

Gunakan animasi Midnight Flow yang lembut dan berbasis CSS. Pastikan konten segera dapat digunakan, preview dipilih manual, dan pengaturan pengurangan animasi dihormati.

### Status dan ruang lingkup

Disetujui oleh pemilik. **Midnight Flow Motion** adalah sistem gerakan untuk Neo-Japanese Midnight Bento, dengan Organic Flow, Ambient Glow, Layered Reveal dan Brush Reveal. Pertahankan Hybrid Art Direction, Anonymous Character, Subtle Otaku, Midnight Blue, Cinematic Brush Typography, Hybrid Cinematic Bento dan Cinematic Minimalist Components. Gerakan artistik organik dan sinematik; umpan balik fungsional cepat. Ini spesifikasi, bukan implementasi atau bukti performa.

### Hero entrance

| Elemen dekoratif | Mulai | Selesai |
| --- | ---: | ---: |
| Background glow | 0ms | 500ms |
| Lunar ornament | 100ms | 550ms |
| Cinematic brush | 180ms | 780ms |
| Anonymous Character | 250ms | 850ms |
| Informasi profil dan CTA | Langsung tersedia | Tidak menunggu animasi |

Nama, peran, deskripsi, heading informatif, navigasi dan CTA tampil dan dapat dioperasikan sejak awal. Tidak ada preloader dekoratif yang memblokir. Timeline hanya untuk dekorasi dan bukan penghalang interaksi; aset statis adalah fallback. Reduced motion langsung memakai keadaan akhir statis. Jangan mengulang pembuka setiap perubahan state.

### Timing dan easing

| Token | Durasi | Penggunaan |
| --- | ---: | --- |
| Instant | 0ms | Fokus dan informasi penting |
| Fast | 120ms | Respons tombol |
| Quick | 180ms | Menu dan perubahan state |
| Normal | 250ms | Card hover dan preview |
| Smooth | 400ms | Reveal dekoratif |
| Cinematic | 600ms | Brush dan ilustrasi |

| Easing | Nilai | Fungsi |
| --- | --- | --- |
| Linear | `linear` | Laju konstan jika diperlukan |
| Standard | `cubic-bezier(0.4, 0, 0.2, 1)` | Perubahan state fungsional |
| Cinematic | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrance artistik |
| Exit | `cubic-bezier(0.4, 0, 1, 1)` | Keluar dekoratif |

Durasi pada timeline hero dapat berbeda dari token umum sesuai rangkaian yang disetujui.

### Micro-interaction

| Interaksi | Efek | Durasi |
| --- | --- | ---: |
| Button hover | Perubahan warna | 120ms |
| Button press | Active state | 120ms |
| Project card hover | Lift maksimal 4px, border | 250ms |
| Icon hover | Pergeseran maksimal 3px | 180ms |
| Thumbnail selection | Border dan indikator aktif | 180ms |
| Project preview | Crossfade | 250ms |
| Input focus | Fokus langsung terlihat | 0ms |
| Mobile menu | Fade dan slide ringan | 180ms |

Hanya elemen interaktif diberi affordance hover. Gunakan state warna yang disetujui. Update pilihan thumbnail secara manual; state pilihan langsung berubah, transisi hanya visual. Tidak ada carousel otomatis default. Focus ring tidak dianimasikan atau dipotong. Pertahankan area sentuh 44×44px dan navigasi keyboard. Hindari magnetic button dan custom cursor pengganti pointer asli. Feedback loading, error, success mengikuti kondisi nyata; tidak menunda informasi penting demi efek.

### Scroll dan ambient

- Scroll reveal hanya pada dekorasi, sekali saat masuk viewport, 400ms dan perpindahan maksimal 12px. Informasi tersedia ketika JavaScript atau animasi gagal. Tidak menggunakan scroll hijacking atau scroll snap paksa.
- Parallax bersifat opsional pada desktop, maksimal 12px; hilangkan pada mobile dan reduced motion. Hindari perpindahan yang mengubah alur layout atau target interaksi.
- Ambient default satu rangkaian singkat maksimal 4 detik, tanpa pengulangan otomatis. Gerakan berulang opsional dengan kontrol penghenti yang jelas; penuhi kebutuhan jeda, berhenti atau sembunyikan yang relevan. Hentikan dekorasi ketika tidak terlihat; tidak ada kedipan/strobo.

### Intensitas per section

| Bagian | Skala panduan |
| --- | ---: |
| Navbar | 15% |
| Hero | 85% |
| Karya unggulan | 50% |
| Tentang | 25% |
| Keahlian | 15% |
| Perjalanan | 30% |
| Karya | 35% |
| Detail karya | 10% |
| Kontak | 15% |
| Footer | 5% |

Angka adalah skala konseptual, bukan kuota elemen yang harus bergerak.

### Teknologi dan performa

CSS-first: CSS Transition untuk state, Keyframes untuk brush reveal/ambient, Tailwind CSS untuk styling dan motion, Intersection Observer untuk mendeteksi viewport, React state untuk menu dan pilihan preview. Motion library opsional jika benar-benar dibutuhkan; GSAP, WebGL dan Three.js bukan dependensi wajib. Prioritaskan transform dan opacity, hindari animasi layout yang tidak perlu, dan hentikan dekorasi di luar area terlihat. Sediakan keadaan statis yang lengkap, termasuk tanpa JavaScript untuk konten yang dapat dirender.

```css
:root {
  --motion-fast: 120ms;
  --motion-quick: 180ms;
  --motion-normal: 250ms;
  --motion-smooth: 400ms;
  --motion-cinematic: 600ms;

  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --motion-card-lift: 4px;
  --motion-reveal-distance: 12px;
  --motion-parallax-max: 12px;
}
```

### Aksesibilitas dan responsive motion

- Hormati `prefers-reduced-motion: reduce` sejak awal dan ketika preferensi berubah; dekorasi langsung menuju keadaan statis, hilangkan parallax dan perpindahan dekoratif, pertahankan state dan fungsi. Jangan sekadar mempercepat animasi yang tidak diperlukan.
- Pastikan fokus langsung tampak, urutan fokus logis, label dan status jelas, serta tindakan tidak tertunda. Motion tidak boleh menjadi satu-satunya pembawa informasi. Informasi utama tidak tersembunyi sampai efek selesai.
- Pada perangkat sentuh, jangan mengandalkan hover; sederhanakan ornamen dan pertahankan respons aksi. Uji kontras di setiap keadaan yang relevan, termasuk saat crossfade.
- Target WCAG 2.2 AA; tambahan desain reduced motion juga mengurangi risiko ketidaknyamanan. Kontrol gerakan otomatis mengikuti kebutuhan kriteria 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html. Tidak ada klaim kepatuhan sebelum audit.

### Aturan MI-01–MI-14

| ID | Peraturan |
| --- | --- |
| MI-01 | Menggunakan Midnight Flow Motion. |
| MI-02 | Gerakan artistik bersifat organik dan sinematik. |
| MI-03 | Interaksi fungsional memberikan respons cepat. |
| MI-04 | Menggunakan motion tokens secara konsisten. |
| MI-05 | Hero menjadi area motion paling ekspresif. |
| MI-06 | Animasi tidak menghambat akses konten. |
| MI-07 | Tidak menggunakan preloader dekoratif yang memblokir halaman. |
| MI-08 | Tidak menggunakan scroll hijacking. |
| MI-09 | Menghormati `prefers-reduced-motion`. |
| MI-10 | Gerakan berulang harus dapat dikontrol sesuai kebutuhan aksesibilitas. |
| MI-11 | Mengutamakan pendekatan CSS-first. |
| MI-12 | Tidak menggunakan efek kedipan atau strobo. |
| MI-13 | Menyederhanakan animasi pada mobile. |
| MI-14 | Menguji performa dan aksesibilitas animasi sebelum publikasi. |

### Pemeriksaan implementasi (belum dilakukan)

- Uji keadaan awal hero dan fallback tanpa animasi; seluruh informasi dan CTA langsung tersedia.
- Uji keyboard, pointer, sentuhan, focus-visible, preview manual, menu dan state asinkron formulir; pastikan fungsi tetap berjalan pada reduced motion.
- Uji viewport sempit dan perangkat nyata, preferensi motion, kontrol penghenti, perpindahan layout, performa saat scroll, serta animasi dekoratif yang keluar viewport.
- Periksa kontras di atas gradien/ilustrasi dan seluruh state; pastikan tidak ada kedipan dan ornamen tidak menghalangi isi.
- Mockup statis tidak dapat membuktikan gerakan, performa, atau aksesibilitas. Implementasi React belum dibuat.

Rujukan: [Spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_design_finalization.md#panduan-art-direction), [Color System](panduan_design_finalization.md#panduan-color-system), [Typography System](panduan_design_finalization.md#panduan-typography-system), [Layout & Composition](panduan_design_finalization.md#panduan-layout-composition), [Component Design](panduan_design_finalization.md#panduan-component-design), [Panduan visualisasi](panduan_design_finalization.md#prompt-visualisasi-google-flow).

<a id="panduan-art-direction"></a>

## Art Direction Guidelines v1.3

### Ringkasan praktis

Gunakan arah Neo-Japanese Midnight Bento dengan suasana Silent Midnight. Ilustrasi karakter anonim dan ornamen Jepang dibuat subtil agar profil dan karya mudah dibaca.

### Status dan ruang lingkup

Keputusan pemilik pada tahap ini:

- Identitas warna: Midnight Blue Gradient (`#02060E` dan `#0356C5`), disetujui pada v1.2.
- Gaya artistik: **Hybrid** (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial).
- Identitas karakter: **Anonymous Character**.
- Intensitas otaku: **Subtle**.

Ketiga keputusan Art Direction terakhir disetujui pemilik. Nama tema, bobot inspirasi, motif, letak karakter, dan detail teknis di bawah adalah usulan kerja untuk eksplorasi; belum merupakan aset atau layout final. Aturan V-01 sampai V-14 pada spesifikasi sistem tetap berlaku. Target recruiter, bahasa Indonesia, struktur konten, dan teknologi tidak berubah.

### Creative direction

Nama tema kerja: **Beyond the Midnight**. Atmosfer malam yang tenang, kreatif, misterius, sinematik, dan modern. Artistik pada kesan pertama, profesional ketika dieksplorasi.

| Inspirasi | Bobot usulan | Fungsi |
| --- | --- | --- |
| Midnight Anime Cinematic | 50% | Pencahayaan, siluet, kedalaman atmosfer |
| Abstract Digital Fluid | 40% | Garis mengalir, bentuk organik, ekspresi teknologi |
| Japanese Manga Editorial | 10% | Asimetri, ritme panel, detail editorial ringan |

Bobot adalah panduan suasana, bukan pembagian area layar atau kuota aset.

### Anonymous Character

Nama kerja: The Silent Observer. Siluet anonim orisinal dengan wajah tidak terlihat jelas. Pilihan sudut pandang belakang, samping, atau bayangan dapat dieksplorasi. Jangan mengasumsikan gender, pakaian, atau ciri fisik pemilik. Karakter tidak memerlukan latar cerita, dialog, atau fitur interaktif baru. Jangan menggunakannya sebagai foto asli atau klaim identitas pemilik. Hindari kemiripan dengan karakter franchise tertentu. Gunakan aset orisinal atau berizin.

### Visual vocabulary (usulan)

- Motif utama: bulan atau lingkaran abstrak; bentuk alternatif masih dapat dieksplorasi.
- Motif pendukung: gelombang seigaiha samar, garis teknis, bentuk fluida organik, tekstur grain halus.
- Pencahayaan: aksen biru lembut, bayangan berlapis, ruang negatif yang luas.
- Tipografi: Cinematic Brush v1.5 disetujui. Knewave sebagai aksen organik, Plus Jakarta Sans untuk heading informatif, Inter untuk isi, Yuji Boku opsional untuk aksara Jepang dekoratif dengan makna yang diperiksa. Lihat [panduan tipografi](panduan_design_finalization.md#panduan-typography-system).
- Hindari kolase manga ramai, karakter franchise, neon berlebihan, dan dekorasi yang menutupi isi.

### Penerapan per bagian (usulan)

| Bagian | Intensitas dekorasi | Arahan |
| --- | --- | --- |
| Navbar | Rendah | Permukaan gelap sederhana, label jelas |
| Hero | Tinggi relatif terhadap bagian lain | Siluet anonim, atmosfer malam, satu fokus abstrak dominan dan aksen Cinematic Brush; teks informatif dan CTA di area tenang |
| Karya unggulan | Sedang | Bingkai editorial, preview asli sebagai fokus |
| Tentang | Rendah-sedang | Foto/avatar asli menyusul; siluet hanya dekorasi opsional |
| Keahlian | Rendah | Garis teknis halus, kategori mudah dipindai |
| Perjalanan | Rendah | Ritme panel editorial, hanya riwayat faktual |
| Daftar karya | Rendah | Screenshot asli dan judul mendominasi |
| Detail karya | Minimal | Dokumentasi teknis, screenshot, informasi kontribusi |
| Kontak | Rendah | Gradien ringan di luar area formulir |
| Footer | Rendah | Aksen gelombang atau garis sederhana |

Tata letak struktural mengikuti [Layout & Composition v1.6](panduan_design_finalization.md#panduan-layout-composition) yang telah disetujui: hero 7:5 pada desktop, teks di kiri dan ilustrasi di kanan; pada mobile teks dan tombol didahulukan. Ilustrasi dekoratif dapat disederhanakan atau disembunyikan jika mengganggu. Urutan fokus dan baca tetap logis. Detail aset dan penempatan ornamen masih berupa usulan.

### Aturan penerapan yang diusulkan

| ID | Aturan |
| --- | --- |
| AD-01 | Pertahankan Midnight Blue sebagai identitas warna. |
| AD-02 | Gabungkan tiga inspirasi Hybrid tanpa menjadikan antarmuka sebuah fanpage. |
| AD-03 | Gunakan karakter anonim sebagai ilustrasi dekoratif, bukan foto asli. |
| AD-04 | Intensitas otaku tetap subtil; batasi motif Jepang dan panel manga pada aksen. |
| AD-05 | Utamakan satu fokus visual pada satu area. |
| AD-06 | Ornamen abstrak tidak menutupi teks, kontrol, atau screenshot karya. |
| AD-07 | Pertahankan bahasa Indonesia; periksa arti tulisan Jepang dekoratif. |
| AD-08 | Gerakan bersifat opsional, lembut, dan tidak menghambat navigasi. Hormati prefers-reduced-motion; animasi berulang yang memerlukan kontrol jeda harus dapat dihentikan. |
| AD-09 | Dekorasi tidak mengganggu urutan fokus, area sentuh, kontras, dan responsivitas. |
| AD-10 | Gunakan aset orisinal atau berizin; mockup bukan bukti karya asli. |

### Motion dan aset

Gerakan mengikuti [Motion & Interaction v1.8](panduan_design_finalization.md#panduan-motion-interaction) yang disetujui: Midnight Flow Motion, CSS-first, ambient default maksimal 4 detik dan tidak berulang, parallax desktop opsional maksimal 12px, serta reduced motion. Parallax, partikel, dan bentuk bergerak tidak wajib; aset dan detail koreografi artistik masih perlu dieksplorasi. Pilih aset statis sebagai baseline. Dekorasi murni tidak perlu diumumkan pembaca layar; gambar informatif memiliki teks alternatif. Optimasi ukuran aset dan uji performa sebelum menambahkan efek. Tidak ada kewajiban menambahkan WebGL, pustaka animasi, atau fitur baru pada tahap ini.

### Pemeriksaan desain

- Identitas Hybrid, Anonymous Character, dan Subtle dapat dikenali tanpa mengaburkan nama, peran, karya, atau kontak.
- CTA dan teks tetap terbaca di atas semua latar.
- Siluet dan ornamen tidak mendominasi studi kasus.
- Versi mobile tetap nyaman tanpa overflow horizontal.
- Semua aset publik mempunyai sumber dan izin yang jelas.
- Placeholder tetap ditandai selama pengembangan dan diganti atau disembunyikan sebelum publikasi.

### Review visual v1.9

Pemilik menyatakan 7/7 aspek review visual sesuai. Arahan Silent Midnight memperjelas preferensi visual: expressive dry brush yang tidak bersaing dengan heading, deep midnight atmosphere, glow selektif, siluet anonim yang tidak dominan, dan negative space lebih luas. Gunakan [panduan visual mockup](panduan_design_finalization.md#panduan-visual-mockup) untuk detail dan batas persetujuan. Proporsi inspirasi, motif, ilustrasi final, dan nama tema tetap merupakan acuan kerja; tidak ada perubahan token atau render Revision 02 baru dalam pembaruan ini.

<a id="panduan-visual-mockup"></a>

## Panduan Visual Mockup & Review v1.9

### Ringkasan praktis

Arah visual sudah ditinjau pemilik. Ikuti Silent Midnight dengan brush ekspresif, atmosfer gelap, ilustrasi subtil, dan ruang lega. Tampilan implementasi tetap membutuhkan review desktop dan mobile.

### Status dan cakupan

Review visual pemilik: 7 dari 7 aspek dinyatakan sesuai pada review terakhir. Arah visual dapat digunakan sebagai baseline Design Finalization. Persetujuan ini mencatat penilaian pemilik, bukan audit teknis atau persetujuan atas semua frame dan aset final. Nama kerja penyempurnaan: **Silent Midnight**, tetap dalam konsep Neo-Japanese Midnight Bento. Tidak ada render Revision 02 baru yang dibuat atau diuji pada pembaruan dokumentasi ini.

Rujukan: [Spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_design_finalization.md#panduan-art-direction), [Color System](panduan_design_finalization.md#panduan-color-system), [Typography System](panduan_design_finalization.md#panduan-typography-system), [Layout & Composition](panduan_design_finalization.md#panduan-layout-composition), [Component Design](panduan_design_finalization.md#panduan-component-design), [Motion & Interaction](panduan_design_finalization.md#panduan-motion-interaction), [Personal Branding](panduan_konten_personal_branding.md#panduan-konten-personal-branding), [Prompt visualisasi](panduan_design_finalization.md#prompt-visualisasi-google-flow).

### Arahan penyempurnaan Silent Midnight

Gunakan arahan revisi sebagai baseline desain berikutnya; angka skala, tingkat glow, dan aset rinci masih acuan eksplorasi, bukan nilai token baru atau ukuran final.

- **Expressive dry brush:** ekspresif, bertekstur, dan tegas; tidak bersaing dengan nama atau heading Frontend Developer. Pengurangan ukuran sekitar 25–35% dibandingkan komposisi awal adalah usulan eksplorasi, bukan ukuran CSS wajib. Pertahankan Knewave sebagai font acuan dan verifikasi hasil font nyata; lettering orisinal dapat dieksplorasi tanpa mengubah font fungsional. Garis bawah dekoratif opsional.
- **Deep midnight atmosphere:** dominasi #02060E dan surface navy, cahaya biru lokal dan lembut. Angka 35% pada simulasi glow merupakan acuan visual konseptual, bukan perubahan palet atau opacity universal. Semua token Color System v1.4, termasuk state tombol dan kontras, tetap berlaku.
- **Anonymous Character:** skala lebih kecil, pencahayaan menyatu dengan background, detail visual selektif, wajah tidak jelas. Karakter hanya mendukung atmosfer. Tidak menyerupai karakter franchise atau menggantikan foto pemilik.
- **Negative space:** berikan area baca yang lega pada identitas, deskripsi dan CTA; gunakan satu fokus artistik per area. Ornamen tidak menutupi informasi, karya, fokus, atau area sentuh.
- **Responsive layout:** pertahankan Hybrid Cinematic Bento, grid 12/8/4, hero 7:5 dan showcase 8:4 di desktop, informasi dan CTA dahulu pada mobile. Frame referensi 1440px dan 390px bukan breakpoint tambahan. Ilustrasi mobile diringkas atau disembunyikan bila diperlukan.
- **Project-first:** preview dan screenshot asli menjadi fokus showcase dan studi kasus. Placeholder tetap dilabeli selama pengembangan, tidak dipresentasikan sebagai karya asli. Detail karya minim dekorasi dan tanpa brush yang mengganggu informasi.

### Visual review versus pengujian implementasi

Review 7/7 adalah persetujuan subjektif pemilik atas kriteria visual. Belum membuktikan ketepatan font, ukuran, kontras, responsivitas pada perangkat nyata, akses keyboard, animasi, performa, dan fungsi pengiriman formulir. Mockup awal hanya berfokus pada hero, karya unggulan, dan awal bagian Tentang. Seluruh frame lanjutan, studi kasus, form state, dan aset final masih perlu diselesaikan atau diverifikasi.

### Design Finalization v2.0 — disetujui

Pemilik menyetujui 6/6 poin finalisasi. Rujukan resmi: [Design Finalization & Handoff v2.0](panduan_design_finalization.md#panduan-design-finalization), termasuk matriks section desktop/mobile, kebutuhan aset dan aturan Design Freeze. Persetujuan kebutuhan/rencana bukan bukti bahwa semua frame atau aset selesai. Tidak ada render Revision 02 baru dalam pembaruan ini. Frame lanjutan, konten asli, implementasi dan QA tetap terbuka.

<a id="prompt-visualisasi-google-flow"></a>

## Panduan Visualisasi — Neo-Japanese Midnight Bento (baseline v2.0)

Dokumen ini menjadi acuan mockup website portofolio **Frontend Developer**. Semua teks antarmuka menggunakan bahasa Indonesia. Mockup adalah referensi visual; screenshot rekaan tidak boleh dipublikasikan sebagai karya asli.

### Ringkasan praktis

Gunakan brief untuk membuat referensi visual Midnight Blue dan Silent Midnight. Ikuti sistem warna, tipografi, dan layout resmi. Periksa status persetujuan tiap brief sebelum digunakan.

### Arahan bersama

Ikuti [Color System & Accessibility v1.4](panduan_design_finalization.md#panduan-color-system) yang telah disetujui. Gunakan Midnight Blue Gradient (#02060E ke #0356C5), kartu navy #081322, elevated surface #10233D, teks utama #F1F5F9, sekunder #94A3B8, muted #8294AC pada surface gelap, link #93C5FD. CTA #0356C5 dengan teks putih #FFFFFF, hover #2563EB, active #0848A8, focus ring #BFDBFE, border fungsional #52749A. Pertahankan proporsi estetika 60:30:10, permukaan gelap solid dan gradien hanya pada area terpilih. Tempatkan teks dan CTA di zona gelap yang terbaca, jangan menumpuk teks sekunder pada ujung gradien terang. Warna merah, kuning, hijau hanya untuk status dengan label/ikon; palet ungu atau cyan tambahan bukan default. Ikuti [Typography System v1.5](panduan_design_finalization.md#panduan-typography-system): Cinematic Brush dengan Knewave untuk aksen artistik besar, Plus Jakarta Sans untuk heading informatif, Inter untuk isi dan antarmuka, serta Yuji Boku opsional untuk kaligrafi Jepang. Jangan menjadikan brush satu-satunya penyampai informasi. Jangan meniru tulisan atau karakter franchise; hasil render font pada mockup hanyalah acuan. Utamakan ruang lega, hierarki jelas, sudut membulat, serta atmosfer malam yang tenang, sinematik, dan profesional untuk recruiter.

Kembangkan fondasi Cozy Bento & Dark Showcase dengan estetika Jepang-modern, inspirasi anime/otaku yang subtil, dan abstraksi organik terkontrol. Ikuti aturan V-01–V-14 pada spesifikasi sistem. Eksplorasi motif seperti gelombang seigaiha, tekstur washi, sapuan tinta, bulan abstrak, garis mengalir, atau grain halus secara selektif, bukan semuanya sekaligus. Gunakan komposisi editorial dengan ruang negatif yang cukup dan asimetri yang tidak mengganggu urutan baca. Hindari fan-art franchise sebagai fokus, cahaya berlebihan, dekorasi yang menutupi konten, dan tulisan Jepang acak. Jika memakai tulisan Jepang dekoratif, periksa maknanya; semua label dan informasi penting tetap dalam bahasa Indonesia.

Ikuti keputusan Art Direction v1.3: Hybrid (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial), Anonymous Character, dan intensitas otaku Subtle. Gunakan suasana sinematik dan bentuk abstrak sebagai fokus dekorasi; manga hanya memengaruhi detail komposisi. Siluet anonim tidak menggantikan foto asli dan tidak menyerupai karakter franchise tertentu. Lihat [Art Direction Guidelines](panduan_design_finalization.md#panduan-art-direction).

Ikuti [Layout & Composition v1.6](panduan_design_finalization.md#panduan-layout-composition): Hybrid Cinematic Bento, grid 12/8/4 kolom (desktop ≥1024px, tablet 768–1023px, mobile <768px), max-width konten 1280px, padding halaman 48/32/20px, gap 24/20/16px, jarak section 96/72/56px. Hero 7:5, karya unggulan 8:4, Tentang dan Kontak 7:5, Keahlian 4:4:4 pada desktop; tablet menyesuaikan ruang dan mobile menumpuk dengan konten dahulu. Gunakan radius 8px untuk thumbnail, 16–20px kartu proyek, 24–28px kontainer besar, kapsul untuk navigasi/tombol tertentu, dan sudut tegas untuk garis dekoratif. Tidak semua bagian berupa kartu.

Ikuti [Component Design System v1.7](panduan_design_finalization.md#panduan-component-design): Cinematic Minimalist Components. Tampilkan CTA utama biru dan secondary navy dengan border fungsional, ghost link, navigasi kapsul, focus ring 2px, kartu proyek radius 20px, skill 16px, editorial 24px, atmosferik 28px, thumbnail 8px. Kontrol mandiri target minimal 44×44px; input minimal 48px dan textarea 120px dengan label yang terlihat, radius 12px. Preview mengikuti pilihan manual dengan indikator aktif selain warna. Ikon outline sederhana; kartu informatif tidak disimulasikan sebagai tombol. Pada mockup state error/success, gunakan teks dan ikon yang jelas, dan label contoh jika bukan kondisi nyata. Ornamen tidak mengganggu area sentuh atau fokus.

Ikuti [Motion & Interaction v1.8](panduan_design_finalization.md#panduan-motion-interaction): Midnight Flow Motion, brush reveal dekoratif, cahaya lembut, CSS-first, preview manual, fokus langsung terlihat. Mockup statis menunjukkan keadaan akhir hero dengan nama, peran dan CTA tetap jelas; jangan menggambarkan animasi sebagai fitur yang sudah diuji. Pada mobile dan reduced motion, gunakan komposisi statis tanpa parallax.

Struktur layout, sistem komponen, dan aturan motion telah disetujui. Review pemilik atas arah visual v1.9 menghasilkan 7/7 aspek sesuai. Terapkan [panduan visual mockup](panduan_design_finalization.md#panduan-visual-mockup): Silent Midnight, expressive dry brush yang lebih tegas dan tidak dominan, dominasi latar hampir hitam dengan pencahayaan biru lokal, siluet anonim lebih kecil dan menyatu dengan background, serta negative space lebih luas. Pertahankan token, font fungsional, dan grid. Motif, ilustrasi, dan komposisi artistik rinci dalam prompt berikut tetap eksplorasi, bukan aset final.

### Hero desktop

```text
Buat mockup desktop website portofolio pribadi Farrel R P sebagai Frontend Developer dengan konsep Neo-Japanese Midnight Bento, pengembangan Cozy Bento & Dark Showcase. Navigasi membulat berisi Beranda, Tentang, Keahlian, Karya, Kontak. Hero menampilkan “Halo, saya Farrel R P”, judul peran “Frontend Developer”, deskripsi ringkas, dan tombol “Lihat Karya” serta “Hubungi Saya”. Susun hero asimetris 7:5 (teks dan CTA / ilustrasi). Di bawahnya ada showcase 8:4 dengan ilustrasi antarmuka netral berlabel “Pratinjau proyek — placeholder” dan daftar thumbnail kecil untuk mengganti preview. Latar midnight black dengan gradien Midnight Blue (#02060E ke #0356C5), kartu navy membulat 28px, aksen biru cahaya bulan, ruang antarelemen lega. Eksplorasi siluet anonim orisinal dengan wajah tidak terlihat, ditempatkan di sisi visual hero dengan pencahayaan malam biru yang lembut dan terlokalisasi, siluet berukuran terkendali dan tidak dominan, serta satu aksen abstrak utama seperti lingkaran bulan atau gelombang lembut. Tambahkan satu aksen tulisan expressive dry brush yang orisinal, bertekstur, tegas, lebih kecil dibandingkan komposisi awal dan tidak bersaing dengan judul profesional, misalnya kata dekoratif “Midnight” (contoh, belum menjadi slogan resmi), dengan Knewave sebagai acuan; boleh berlapis dengan ilustrasi selama nama Farrel R P, peran, deskripsi, dan CTA tetap jelas dan terpisah. Aksara Jepang opsional dalam gaya Yuji Boku dengan makna yang benar. Pertahankan ruang negatif untuk teks dan tombol. Gunakan komposisi bento sedikit asimetris dan nuansa Jepang-modern yang subtil. Ornamen tidak menutupi headline, tombol, atau preview karya. Jangan menampilkan nama proyek contoh, metrik, pengalaman, atau status ketersediaan yang belum dikonfirmasi.
```

### Tentang, keahlian, dan perjalanan

```text
Buat bagian tengah website portofolio Frontend Developer dalam bahasa Indonesia. Bagian Tentang Saya menggunakan dua kolom 7:5: narasi singkat dan area foto/avatar berlabel placeholder. Bagian Keahlian memakai grid 4:4:4 dengan tiga kartu kategori Dasar Web, Komponen & Interaksi, dan Alat Pengembangan; konten kemampuan belum diisi dan ditandai sebagai placeholder. Sediakan rancangan timeline perjalanan belajar dengan label data menyusul, tanpa tahun atau pengalaman rekaan. Pertahankan latar midnight black #02060E, kartu navy #081322, sudut lembut, dan aksen biru yang halus. Area foto/avatar tetap menunggu aset asli. Bila siluet anonim digunakan, perlakukan sebagai ilustrasi dekoratif, bukan foto pemilik. Eksplorasi tekstur washi samar atau motif geometris Jepang yang ringan pada area dekoratif; jangan mengurangi kontras teks atau fokus pada data asli.
```

### Daftar dan detail karya

```text
Buat galeri portofolio frontend hingga tiga kolom pada desktop, dua jika tablet cukup ruang, dan satu pada mobile. Kartu menampilkan ilustrasi netral berlabel placeholder, judul Proyek 01, Proyek 02, Proyek 03, keterangan konten akan ditambahkan, dan tombol Lihat Detail. Hindari logo klien atau klaim hasil rekaan. Buat juga rancangan halaman detail satu kolom utama dengan lebar baca terkontrol dan navigasi kembali dan ruang untuk tujuan proyek, kontribusi, fitur, teknologi, tantangan implementasi, solusi, hasil, serta screenshot. Demo dan repositori hanya muncul jika tautan asli tersedia. Gaya Neo-Japanese Midnight Bento dengan warna biru malam, aksen editorial atau garis abstrak ringan pada bingkai, serta tipografi yang mudah dibaca. Screenshot karya menjadi fokus utama, bukan dekorasi. Gunakan heading Plus Jakarta Sans dan teks Inter; jangan gunakan brush pada halaman detail karya. Jangan gunakan karakter sebagai elemen dominan galeri atau halaman studi kasus.
```

### Kontak dan mobile

```text
Buat bagian Mari Terhubung dengan formulir Nama, Email, Pesan dan tombol Kirim Pesan. Gunakan split layout 7:5 pada desktop. Di samping formulir terdapat area saluran kontak yang menunggu data asli tanpa alamat contoh yang terlihat seperti tujuan nyata. Buat versi mobile satu kolom dengan menu ringkas, informasi hero dan CTA sebelum ilustrasi, preview utama sebelum thumbnail, kartu karya lebar penuh, serta tombol yang nyaman disentuh. Footer minimal horizontal pada desktop dan ditumpuk bila ruang mobile sempit. Gunakan seluruh label dalam bahasa Indonesia. Pertahankan palet Midnight Blue, kontras, ruang lega, dan sudut membulat tanpa cahaya berlebihan. Letakkan aksen Jepang dan abstrak secara ringan di luar area input; pada mobile, kecilkan atau hilangkan teks brush dekoratif bila ruang tidak cukup, sederhanakan atau sembunyikan siluet dekoratif, lapisan abstrak, serta ornamen yang mengganggu isi, fokus keyboard, atau area sentuh.
```

### Visual Mockup — brief dan hasil review v1.9

Gunakan dua ukuran acuan: desktop 1440px dengan area konten maksimal 1280px, dan mobile 390px dengan padding 20px. Ukuran ini adalah frame review, bukan breakpoint tambahan. Prioritaskan hero dan karya unggulan sebagai studi tampilan pertama. Rancangan lanjutan mencakup seluruh beranda, detail karya, dan formulir pada state default, focus, error, loading, sukses, serta gagal yang ditandai sebagai contoh.

- Hero: identitas profesional pada sisi kiri desktop; siluet anonim orisinal, aksen brush dekoratif dan bentuk bulan/gelombang di sisi visual. Mobile: informasi dan dua CTA sebelum ilustrasi. Jangan menggunakan karakter franchise atau menyajikan siluet sebagai foto pemilik.
- Karya unggulan: preview netral berlabel placeholder, tiga slot pilihan manual dengan indikator aktif, preview menjadi fokus utama. Tidak ada screenshot atau klaim karya nyata yang belum diberikan.
- Isi: gunakan hanya draft yang terdapat pada panduan personal branding. Jangan mengarang riwayat, tingkat kemampuan, status ketersediaan, kontak, metrik, atau tautan demo.
- Estetika: midnight black dan navy dominan, cobalt blue sebagai aksen, teks putih lembut, bento asimetris dan negative space. Satu fokus artistik utama; hindari neon berlebihan dan kanji acak. Brush hanya dekorasi.
- Review: identitas terbaca cepat, CTA jelas, preview tidak tertutupi ornamen, urutan mobile logis, dan elemen antarmuka tampak konsisten. Gambar hasil visualisasi bukan bukti ukuran piksel, font, kontras, fungsi, animasi, atau aksesibilitas aktual. Review kriteria arah visual terakhir memperoleh 7/7 sesuai menurut pemilik. Design Finalization v2.0 telah disetujui sebagai spesifikasi; review frame seluruh halaman dan aset final masih perlu dilakukan. Lihat [matriks frame dan kebutuhan aset](panduan_design_finalization.md#panduan-design-finalization). Belum ada render Revision 02 baru pada pembaruan ini.

### Catatan implementasi

Adaptasikan referensi ke ukuran layar sebenarnya. Interaksi keyboard, validasi formulir, keterbacaan, dan pengurangan animasi mengikuti spesifikasi sistem. Jangan menggunakan gambar mockup sebagai pengganti elemen antarmuka yang harus interaktif.

<a id="panduan-design-system-implementation"></a>

## Design System Implementation v2.5 — Token-driven Styling Architecture

### Ringkasan praktis

app/styles/tokens.css menjadi sumber nilai desain. Hubungkan token ke Tailwind v4 melalui CSS-first. Gunakan varian komponen bertipe, styling responsif, fokus terlihat, dan reduced motion.

### Status dan batasan

Disetujui pemilik. Design Freeze v2.0 tetap berlaku; dokumen ini menerjemahkan keputusan visual menjadi spesifikasi teknis, bukan mengubah palet, font, layout, atau motion. Contoh kode belum dijalankan. React Router Framework Mode, Vite, TypeScript strict dan Tailwind CSS v4 mengikuti [Technology Stack](panduan_project_architecture.md#panduan-technology-stack). Struktur mengikuti [Project Architecture](panduan_project_architecture.md#panduan-project-architecture).

### Sumber acuan

- [Color System v1.4](panduan_design_finalization.md#panduan-color-system): semua nilai warna, state, gradien dan status.
- [Typography v1.5](panduan_design_finalization.md#panduan-typography-system): font, hierarki, weight, line height dan tracking.
- [Layout v1.6](panduan_design_finalization.md#panduan-layout-composition): breakpoint, grid, spacing dan shape.
- [Component Design v1.7](panduan_design_finalization.md#panduan-component-design): komponen, ukuran minimum, radius dan state.
- [Motion v1.8](panduan_design_finalization.md#panduan-motion-interaction): timing, easing, reduced motion dan gerak dekoratif.
- [Visual Mockup v1.9](panduan_design_finalization.md#panduan-visual-mockup): Silent Midnight, ilustrasi subtil, brush dan negative space.
- [Design Finalization v2.0](panduan_design_finalization.md#panduan-design-finalization): aturan perubahan dan kriteria penerimaan.

### Struktur stylesheet

```text
app/styles/
  index.css    # Entry stylesheet, integrasi Tailwind
  tokens.css   # Satu sumber nilai styling dan pemetaan utility
  fonts.css    # @font-face dan fallback
  base.css     # HTML dasar, tipografi, focus-visible
  motion.css   # Keyframes, hover, reduced motion
```

Plugin `@tailwindcss/vite` terintegrasi dengan plugin React Router pada konfigurasi Vite; import stylesheet satu kali melalui `app/root.tsx`. Tidak menambah framework komponen, CSS-in-JS atau library variant baru. Contoh `index.css`:

```css
@import "tailwindcss" source("..");
@import "./tokens.css";
@import "./fonts.css";
@import "./base.css";
@import "./motion.css";
```

### Token warna

Salinan nilai normatif di bawah berasal dari Color System v1.4. Alias dengan nilai sama dapat merujuk pada token dasar agar tidak terjadi duplikasi; nilai efektif tidak berubah. `--border-subtle` dekoratif berupa rgba, bukan pengganti batas fungsional. Gunakan token putih `--text-on-accent` untuk CTA.

```css
:root {
  --bg-canvas: #02060E;
  --bg-card: #081322;
  --bg-card-elevated: #10233D;
  --bg-pill: var(--bg-card-elevated);
  --bg-accent: var(--accent-primary);
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #8294AC;
  --text-link: #93C5FD;
  --text-on-accent: #FFFFFF;
  --text-disabled: #64748B;
  --accent-primary: #0356C5;
  --accent-hover: #2563EB;
  --accent-active: #0848A8;
  --accent-electric: #3B82F6;
  --accent-azure: #60A5FA;
  --accent-soft: var(--text-link);
  --focus-ring: #BFDBFE;
  --border-functional: #52749A;
  --border-subtle: rgba(147, 197, 253, 0.14);
  --border-active: var(--border-functional);
  --bg-disabled: var(--bg-card-elevated);
  --status-success: #86EFAC;
  --bg-success: #10291F;
  --status-warning: #FCD34D;
  --bg-warning: #2C2515;
  --status-error: #FCA5A5;
  --bg-error: #301C24;
  --status-info: var(--text-link);
  --bg-info: var(--bg-card-elevated);
  --gradient-midnight: linear-gradient(135deg, #02060E 0%, #0356C5 100%);
  --gradient-glow: radial-gradient(ellipse at 70% 30%, #0356C5 0%, #10233D 50%, #02060E 100%);
  --gradient-surface: linear-gradient(180deg, #10233D 0%, #081322 100%);
  --gradient-lunar: linear-gradient(135deg, #93C5FD 0%, #0356C5 50%, #02060E 100%);
}

@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-card);
  --color-elevated: var(--bg-card-elevated);
  --color-primary: var(--accent-primary);
  --color-primary-hover: var(--accent-hover);
  --color-primary-active: var(--accent-active);
  --color-content: var(--text-primary);
  --color-secondary: var(--text-secondary);
  --color-muted: var(--text-muted);
  --color-link: var(--text-link);
  --color-on-accent: var(--text-on-accent);
  --color-disabled: var(--text-disabled);
  --color-disabled-surface: var(--bg-disabled);
  --color-functional: var(--border-functional);
  --color-subtle: var(--border-subtle);
  --color-focus: var(--focus-ring);
  --color-electric: var(--accent-electric);
  --color-azure: var(--accent-azure);
  --color-success: var(--status-success);
  --color-success-surface: var(--bg-success);
  --color-warning: var(--status-warning);
  --color-warning-surface: var(--bg-warning);
  --color-error: var(--status-error);
  --color-error-surface: var(--bg-error);
  --color-info: var(--status-info);
  --color-info-surface: var(--bg-info);
}
```

Nama utility merupakan pemetaan teknis, bukan perubahan nilai warna. Gunakan `bg-canvas`, `bg-surface`, `bg-elevated`, `bg-primary`, `text-content`, `text-secondary`, `text-muted`, `text-link`, `border-functional`, dan `outline-focus`. Gradien dapat dipakai via `background-image: var(--gradient-midnight)` dan token lainnya. Nilai alias warna status hanya dipakai untuk status.

### Tipografi

```css
:root {
  --font-expressive: "Knewave", cursive;
  --font-display: "Plus Jakarta Sans", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-japanese: "Yuji Boku", serif;

  --text-artistic: clamp(2.5rem, 7vw, 7rem);
  --text-hero: clamp(2.125rem, 4vw, 3.25rem);
  --text-heading: clamp(1.5rem, 3vw, 2rem);
  --text-body: 1rem;
  --text-caption: 0.75rem;

  --leading-heading: 1.15;
  --leading-body: 1.65;
}

@theme inline {
  --font-brush: var(--font-expressive);
  --font-heading: var(--font-display);
  --font-copy: var(--font-body);
  --font-cultural: var(--font-japanese);
}
```

| Elemen | Mobile | Desktop | Weight |
| --- | ---: | ---: | ---: |
| Artistic | 40–56px | 80–112px | 400 |
| Hero | 34px | 52px | 700 |
| Page title | 28px | 40px | 700 |
| Section heading | 24px | 32px | 700 |
| Card heading | 18px | 20px | 600 |
| Body | 16px | 16px | 400 |
| Navigation | 16px | 14px | 500 |
| Button | 14px | 14px | 600 |
| Caption | 12px | 12px | 400 |
| Tag | 12px | 12px | 500 |
| Input | 16px | 16px | 400 |
| Japanese accent (opsional) | 20–32px | 32–64px | 400 |

Ukuran acuan root 16px; gunakan rem dan clamp yang disesuaikan dengan rentang masing-masing breakpoint. Contoh clamp dari v1.5 adalah titik awal, bukan pengganti batas mobile/desktop. Ukuran artistic display tetap mengikuti komposisi Silent Midnight, tidak mendominasi heading. Line height/spacing mengikuti v1.5: brush 1.10; hero 1.15 dan -0.035em; section 1.25 dan -0.025em; card 1.35 dan -0.015em; body 1.65; button 1.40; editorial 1.50 dan +0.10em; Japanese 1.50. Host sendiri WOFF2 jika lisensi dan aset memungkinkan; detail pada [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) yang telah disetujui. Jangan pakai brush untuk informasi penting secara tunggal.

### Grid, spacing, dan radius

| Parameter | Mobile | Tablet | Desktop |
| --- | ---: | ---: | ---: |
| Breakpoint acuan | <768px | 768–1023px | >=1024px |
| Kolom | 4 | 8 | 12 |
| Gap | 16px | 20px | 24px |
| Padding luar per sisi | 20px | 32px | 48px |
| Section spacing | 56px | 72px | 96px |
| Card padding | 16px | 20px | 24px |

Gunakan md 48rem, lg 64rem (acuan ukuran default 16px); layout harus tetap reflow saat preferensi ukuran teks berubah. Skala spacing berbasis 4px pada root 16px; max-width 1280px pada area grid di dalam padding. Contoh:

```tsx
import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="px-5 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1280px]">
        {children}
      </div>
    </div>
  );
}
```

```tsx
<div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-5 lg:grid-cols-12 lg:gap-6">
  <div className="col-span-4 min-w-0 lg:col-span-7">{/* Konten */}</div>
  <div className="col-span-4 min-w-0 lg:col-span-5">{/* Visual */}</div>
</div>
```

Tablet dapat ditumpuk jika perlu; urutan DOM teks/CTA dahulu. Gunakan jarak section acuan `py-14 md:py-18 lg:py-24` jika padding simetris memang dikehendaki, atau gap antarseksi ekuivalen tanpa menggandakan jarak. Spacing tidak boleh memotong teks.

```css
@theme {
  --radius-thumbnail: 0.5rem;
  --radius-input: 0.75rem;
  --radius-skill: 1rem;
  --radius-project: 1.25rem;
  --radius-editorial: 1.5rem;
  --radius-atmospheric: 1.75rem;
}
```

Gunakan `rounded-full` untuk pill, radius 0 untuk garis editorial. Target kontrol mandiri minimal 44×44px, CTA besar minimal 52px, input minimal 48px, textarea minimal 120px. Tinggi minimum bukan tinggi tetap.

### Typed Component Variants

Contoh class mapping statis, bukan komponen lengkap:

```tsx
type ButtonVariant = "primary" | "secondary" | "ghost";
const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-accent border-functional hover:bg-primary-hover active:bg-primary-active",
  secondary: "bg-surface text-content border-functional hover:bg-elevated",
  ghost: "bg-transparent text-link border-transparent hover:underline",
};
```

Komponen Button untuk aksi, Link/anchor untuk navigasi seperti Lihat Karya; berbagi styling tanpa mengubah semantik. IconButton punya nama aksesibel. Gunakan class lengkap, bukan interpolasi fragmen seperti `bg-${color}`. Gabungkan class dasar untuk ukuran, radius, border, font, state fokus, disabled dan loading; pastikan disabled tidak menerima aksi dan hover tidak membuatnya tampak aktif. Status loading dan error diumumkan sesuai fungsi. Border dan focus ring tidak terpotong. Tidak menambah dependency variant tanpa kebutuhan.

### Motion

```css
:root {
  --motion-fast: 120ms;
  --motion-quick: 180ms;
  --motion-normal: 250ms;
  --motion-smooth: 400ms;
  --motion-cinematic: 600ms;

  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --motion-card-lift: 4px;
  --motion-reveal-distance: 12px;
  --motion-parallax-max: 12px;
}
```

Tambahkan keyframes khusus di `motion.css`. Contoh lift kartu hanya untuk kontrol yang interaktif:

```css
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .interactive-card {
    transition: transform var(--motion-normal) var(--ease-standard);
  }
  .interactive-card:hover {
    transform: translateY(calc(-1 * var(--motion-card-lift)));
  }
}
```

Timing 0/120/180/250/400/600ms, easing, hero sampai 850ms, ambient default maksimal 4 detik, parallax maksimal 12px opsional desktop tetap mengikuti v1.8. Jangan menunda informasi atau CTA. Hover/focus tanpa gerak tetap memiliki perubahan visual. Hilangkan perpindahan, parallax, reveal dan gerakan dekoratif pada reduced motion; pertahankan fungsi. Untuk deklarasi durasi/easing lain, rujuk token di atas, hindari duplikasi.

### Base CSS dan aksesibilitas

```css
@layer base {
  html { color-scheme: dark; }
  body {
    background: var(--bg-canvas);
    color: var(--text-primary);
    font-family: var(--font-body);
    line-height: 1.65;
  }
  :focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
}
```

Uji pasangan warna solid berdasarkan panduan warna (misalnya primary text 18.52:1, secondary 7.27:1, CTA putih 6.69:1, muted pada elevated 5.10:1). Uji kontras komposit, batas, fokus dan state aktual; target WCAG 2.2 AA bukan sertifikasi. Pastikan font fallback, zoom 200%, reflow, label, status, keyboard, dan reduced motion. Tidak mengunci ukuran root terhadap preferensi pengguna.

### DSI-01–DSI-14

| ID | Aturan |
| --- | --- |
| DSI-01 | Menggunakan Token-driven Styling Architecture. |
| DSI-02 | Mempertahankan Design Freeze v2.0. |
| DSI-03 | `tokens.css` menjadi sumber nilai design tokens. |
| DSI-04 | Menggunakan Tailwind CSS v4 dengan pendekatan CSS-first. |
| DSI-05 | Menghindari duplikasi nilai HEX dan token. |
| DSI-06 | Menggunakan semantic utility classes. |
| DSI-07 | Menggunakan mobile-first responsive design. |
| DSI-08 | Mempertahankan sistem grid 12–8–4. |
| DSI-09 | Menggunakan typed component variants. |
| DSI-10 | Menghindari class Tailwind yang dibentuk dari potongan string dinamis. |
| DSI-11 | Mempertahankan Midnight Flow Motion. |
| DSI-12 | Mendukung focus-visible dan reduced motion. |
| DSI-13 | Menghindari dependensi styling yang tidak diperlukan. |
| DSI-14 | Memverifikasi hasil styling melalui browser dan production build. |

### Referensi teknis

Referensi teknis: [Tailwind theme variables](https://tailwindcss.com/docs/theme), [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [Tailwind React Router integration](https://tailwindcss.com/docs/installation/framework-guides/react-router).
