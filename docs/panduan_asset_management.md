# Asset Management v2.6 — Optimized Cinematic Asset System

## Ringkasan praktis

Gunakan aset asli atau berizin, gambar responsif, dan format yang hemat ukuran. Target awal gambar dan font maksimal 600 KB. Catat izin di asset_registry.md.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui pemilik. Melengkapi [Design Freeze v2.0](panduan_design_finalization.md), [Project Architecture v2.2](panduan_project_architecture.md), [Data & Content Architecture v2.4](panduan_data_content_architecture.md) dan [Design System Implementation v2.5](panduan_design_system_implementation.md). Silent Midnight, Anonymous Character, Cinematic Brush dan seluruh token baseline tidak berubah. Prinsip: visual quality, performance, authenticity, maintainability. Tidak ada aset final yang dibuat atau lisensi file individual yang telah diverifikasi dalam pembaruan dokumentasi ini.

## Kategori dan art direction

- Artistic: ilustrasi siluet anonim orisinal/berizin, dry brush, lunar ornament, abstract fluid. Ilustrasi hero mendukung identitas profesional, tidak mendominasi; mobile lebih ringkas. Ornamen reusable dan opsional, tidak perlu membuat ilustrasi tiap section.
- Project: screenshot, thumbnail dan galeri karya asli yang diizinkan; detail antarmuka tetap tajam, bukan screenshot rekaan.
- Typography: Knewave, Plus Jakarta Sans, Inter; Yuji Boku opsional. Ikuti peran dan weight baseline v1.5.
- Interface: Lucide React, SVG, favicon dan Open Graph. Logo brand mengikuti izin yang berlaku.

## Struktur folder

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
  asset_registry.md
```

Aset artistik yang diimpor Vite mendapat pemrosesan/hash sesuai build; `public/` disalin tanpa transformasi. Media proyek memakai referensi URL publik yang dapat dipakai konfigurasi pre-render tanpa import khusus bundler. Sesuaikan base URL hosting saat implementasi, termasuk akses langsung studi kasus. `public/` dan bundle hanya berisi aset yang telah diizinkan. Master berat, referensi privat, dan draft rahasia di luar repo/build publik. Buat folder sesuai kebutuhan.

## Format dan budget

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

Target gabungan gambar dan font yang ditransfer pada tampilan awal beranda: maksimal 600 KB (target internal, bukan hasil pengukuran atau jaminan). Angka per file adalah target varian yang dikirim, font dihitung agregat. Budget total tetap mengikat meskipun masing-masing aset memenuhi target sendiri; tidak semua maksimum per file dapat dipakai sekaligus. Ukur cold-cache pada viewport desktop/mobile dengan DPR representatif; catat kondisi jaringan dan aset yang benar-benar dimuat pada awal. Budget HTML/CSS/JS dan transfer total 900 KB mengikuti [SEO & Performance v2.8](panduan_seo_performance.md); 600 KB gambar/font tetap mengikat. Jika melampaui target, optimalkan resolusi, kompresi, loading dan ornamen tanpa mengubah identitas atau mengurangi keterbacaan screenshot. Dokumentasikan pengecualian yang memerlukan persetujuan.

## Responsive images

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

## Loading dan font

Critical: aset LCP tidak lazy; `fetchPriority="high"` selektif berdasarkan pengukuran. Normal: aset awal yang bukan prioritas. Lazy: galeri dan gambar di bawah viewport. On demand: varian resolusi tinggi ketika preview/lightbox benar-benar dipilih; tidak menambah lightbox baru di luar scope. Preview awal tidak mengunduh semua gambar besar. Aset dekoratif tidak menghalangi konten.

Self-host WOFF2 jika izin/aset memungkinkan, `font-display: swap`, fallback sesuai peran, weight/glyph yang benar-benar diperlukan. Knewave 400; Plus Jakarta Sans 600–800; Inter 400–600; Yuji Boku 400 opsional dan tidak dimuat jika tak dipakai. Preload hanya font yang terbukti penting; gunakan URL dan konfigurasi crossorigin sesuai pemuatan aktual. Periksa rendering, fallback, layout shift, lisensi dan atribusi setiap file; simpan pemberitahuan lisensi yang diwajibkan. Jangan menganggap pemilihan font berarti file sudah tersedia.

## Pipeline dan penamaan

Original asset -> review keaslian, privasi dan izin -> resize/crop/kompresi -> export -> [asset registry](asset_registry.md) -> validasi production build. Optimasi manual cukup untuk V1; script Sharp atau image CDN tidak wajib. Nama lowercase kebab-case, deskriptif, suffix lebar jika ada varian, misalnya `anonymous-hero-desktop-1280.webp`, `anonymous-hero-mobile-768.webp`, `dry-brush-01.svg`, `fluid-wave-01.svg`, `profile-640.webp`, `thumbnail-800.webp`, `dashboard-overview-1280.webp`, `og-home.jpg`. Contoh nama bukan aset yang ada. Media dikelompokkan berdasarkan slug; file public dapat memakai suffix versi agar cache tidak mempertahankan aset lama.

## Lisensi dan status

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

## AM-01–AM-14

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

Referensi teknis: [Vite static asset handling](https://vite.dev/guide/assets), [MDN responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), [web.dev optimize LCP](https://web.dev/articles/optimize-lcp), [Google Fonts FAQ](https://developers.google.com/fonts/faq). Verifikasi kompatibilitas, lisensi individual, kualitas aset, ukuran transfer dan production build saat implementasi. [Contact Integration v2.7](panduan_contact_integration.md) disetujui. [SEO & Performance v2.8](panduan_seo_performance.md) disetujui; total budget awal 900 KB. Tahap berikutnya Testing Strategy v2.9.
