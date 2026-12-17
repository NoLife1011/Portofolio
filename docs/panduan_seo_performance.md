# SEO & Performance v2.8

## Ringkasan praktis

Siapkan metadata, canonical, sitemap, robots, dan informasi berbagi. Target transfer awal maksimal 900 KB, termasuk gambar/font maksimal 600 KB. Ukur Web Vitals dan Lighthouse sesuai metode di bawah.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan tujuan

Disetujui pemilik pada 14 Desember 2026: Search-ready & Performance-first Architecture. Melengkapi baseline [Design Freeze v2.0](panduan_design_finalization.md), [Technology Stack v2.1](panduan_technology_stack.md), [Routing System v2.3](panduan_routing_system.md), [Data & Content Architecture v2.4](panduan_data_content_architecture.md), [Asset Management v2.6](panduan_asset_management.md) dan [Contact Integration v2.7](panduan_contact_integration.md). Identitas Silent Midnight tetap. Target dan contoh di bawah merupakan spesifikasi, bukan hasil audit, jaminan ranking atau pengindeksan. Domain, aset, konten final, hosting dan build belum tersedia.

## Arsitektur SEO

- Static pre-rendering dengan React Router Framework Mode, `ssr: false`: HTML dan metadata awal tersedia tanpa menunggu hydration. Semua URL karya publik didaftarkan saat build dari `publishedProjects`; HTML dan route data berasal dari konten yang sama. Tidak ada server action/headers pada runtime statis.
- Beranda `/` dan setiap `/karya/:slug` publik punya metadata unik. Gunakan URL absolut canonical, aturan trailing slash konsisten dengan hosting, redirect untuk URL yang berubah, dan tautan internal valid.
- `app/content/site.ts` menyimpan konfigurasi publik situs (nama dan origin produksi). `app/lib/seo.ts` menghasilkan metadata, `scripts/generate-seo.ts` menyiapkan sitemap dan robots sesuai environment. Modul yang dijalankan saat build harus bebas DOM dan import yang hanya diproses bundler. Nama file merupakan rancangan; belum dibuat. Jangan membocorkan draft atau rahasia dalam metadata.
- Metadata dimasukkan ke HTML setiap halaman saat build, bukan hanya diubah setelah mount. Periksa HTML output, termasuk navigasi client. `build/client/` adalah artefak deployment, bukan sumber yang diedit manual.

## Metadata dan social sharing

| Halaman | Title pattern |
| --- | --- |
| Beranda | Farrel R P — Frontend Developer |
| Detail karya | [Nama Proyek] — Studi Kasus · Farrel R P |
| 404 | Halaman Tidak Ditemukan · Farrel R P |

Description ringkas, unik, sesuai fakta; tidak ada batas karakter Google yang mutlak. Contoh deskripsi beranda mengikuti draft personal branding dan memerlukan konfirmasi sebelum publikasi. Jangan menjanjikan tampilan hasil pencarian persis seperti preview.

| Metadata | Ketentuan |
| --- | --- |
| `title`, `description` | Relevan untuk halaman |
| `canonical` | URL absolut resmi halaman valid |
| `og:title`, `og:description` | Judul dan ringkasan faktual |
| `og:url` | Canonical |
| `og:image` | URL absolut aset publik yang dapat diakses |
| `og:image:alt` | Deskripsi sesuai fungsi gambar |
| `og:locale` | `id_ID` |
| `og:type` | `website` |
| `twitter:card` | `summary_large_image` |
| Favicon | Aset final yang diizinkan |

Acuan gambar sosial 1200 × 630px. Beranda mengikuti Silent Midnight, detail mengutamakan screenshot asli. Pastikan format gambar sosial kompatibel dengan platform target (JPEG/PNG dapat digunakan sesuai kebutuhan). Jangan mengklaim preview sudah dibuat atau diuji. Nama domain `portfolio.example` dalam contoh hanya placeholder; tidak boleh muncul di production.

## Sitemap, robots, indexing, error

- Sitemap XML dibangkitkan saat build dari beranda dan URL konkret `publishedProjects`, memakai canonical absolut. XML di-escape, tidak menyertakan hash section, draft, placeholder, 404 atau URL redirect. `lastmod` hanya jika tanggal perubahan benar-benar diketahui. Periksa XML dan status HTTP tiap URL.
- `robots.txt` produksi mengizinkan crawling halaman publik dan menunjuk sitemap pada origin produksi. `public/robots.txt` dapat menjadi template; proses build menghasilkan versi environment yang benar, bukan dua sumber konflik. Contoh `Sitemap: https://portfolio.example/sitemap.xml` hanya contoh. Jangan menayangkan placeholder origin.
- Preview/staging: gunakan proteksi akses bila konten privat; untuk preview publik yang tidak ingin terindeks, gunakan `noindex` melalui HTML atau header dan izinkan crawler membaca instruksi itu. Jangan mengandalkan robots.txt sebagai proteksi privasi atau satu-satunya cara mencegah indexing. Draft privat tidak boleh masuk build.
- HTTP 404 pada direct request untuk rute/slug tidak valid harus diverifikasi di hosting. Jangan menerapkan fallback 200 menyeluruh. Catch-all React bukan penentu status HTTP static hosting. Error page tidak masuk sitemap dan tidak ditargetkan indexing. Konfigurasi artefak 404 dan static hosting mengikuti [Deployment Strategy v3.0](panduan_deployment_strategy.md); uji HTTP aktual.
- Google Search Console dan sitemap submission digunakan setelah domain produksi tersedia. Tidak ada jaminan indexing atau ranking.

## Structured data dan semantic HTML

JSON-LD `ProfilePage` dengan `mainEntity` `Person` pada beranda; hanya data faktual yang terlihat/relevan. `BreadcrumbList` jika breadcrumb ditampilkan; `CreativeWork` pada karya bila cocok. Tidak semua schema merupakan rich result yang didukung Google. Jangan mengarang rating, organisasi, penghargaan, foto atau profil sosial. Serialize JSON-LD dengan aman (escape karakter `<` dalam string JSON sebelum memasukkannya ke script) dan hindari markup tak terpercaya.

Contoh minimal (nama/peran dari baseline):

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "mainEntity": {
    "@type": "Person",
    "name": "Farrel R P",
    "jobTitle": "Frontend Developer"
  }
}
```

Gunakan `lang="id"`, header/nav/main/footer, satu heading utama jelas per halaman, h2 section dan h3 karya secara hierarkis. Brush hanya dekorasi. Isi studi kasus berupa teks HTML, screenshot punya alt sesuai fungsi. Section tanpa data disembunyikan sesuai DC-10, navigasi menyesuaikan.

## Target Core Web Vitals dan Lighthouse

| Metrik | Good | Needs improvement | Poor |
| --- | --- | --- | --- |
| LCP | ≤ 2,5 s | > 2,5–4 s | > 4 s |
| INP | ≤ 200 ms | > 200–500 ms | > 500 ms |
| CLS | ≤ 0,1 | > 0,1–0,25 | > 0,25 |

Target field pada persentil ke-75, terpisah mobile/desktop. Website baru mungkin belum memiliki sampel data pengguna nyata. Lighthouse merupakan lab; TBT dapat membantu diagnosis responsivitas, bukan pengganti INP field. Periksa lab dan field secara terpisah; tidak mengklaim target field tercapai jika data tidak ada.

| Lighthouse | Target internal |
| --- | ---: |
| Performance | ≥ 90 |
| Accessibility | ≥ 95 |
| Best Practices | ≥ 95 |
| SEO | ≥ 95 |

Uji production build dengan profil perangkat/jaringan, versi tool, dan kondisi yang konsisten; minimal tiga pengukuran dan gunakan median. Uji beranda dan studi kasus representatif pada mobile/desktop. Simpan hasil dan kondisi. Target WCAG 2.2 AA tetap membutuhkan pemeriksaan manual, bukan sekadar skor Lighthouse/axe.

## Performance budget

| Kategori | Maksimum transfer awal |
| --- | ---: |
| Gambar dan font (AM v2.6) | 600 KB |
| JavaScript | 180 KB |
| CSS | 40 KB |
| HTML dan initial route data | 50 KB |
| Resource lainnya | 30 KB |
| Total | 900 KB |

Batas per kategori tetap berlaku meskipun total di bawah 900 KB. Ukur cold-cache dari production build yang disajikan dengan kompresi representatif, jumlahkan body resource yang ditransfer setelah kompresi jaringan (KB = 1000 bytes untuk konsistensi pengukuran; jangan campur decoded size dan transfer headers). Termasuk resource pihak ketiga yang dimuat pada awal, tidak termasuk resource yang baru dipicu interaksi/scroll. Gambar dan font tidak dihitung ganda. Catat viewport, DPR, jaringan, versi build, kondisi cache, batas fase awal pengukuran yang konsisten dan resource yang terhitung. Aset inline dihitung pada resource pembawanya, tanpa hitung ganda. Ukur beranda dan halaman studi kasus representatif; batas aset per varian tetap mengikuti AM v2.6. Target bukan hasil ukur aktual. Catat pelanggaran, optimalkan, uji kembali; pengecualian perlu persetujuan. Jangan mengurangi aksesibilitas atau mengubah baseline visual diam-diam.

## Optimasi

- LCP: HTML statis, hero/gambar responsif dengan dimensi, hindari lazy load untuk kandidat LCP, priority selektif setelah pengukuran. Font WOFF2 sesuai lisensi, subset/weight sesuai kebutuhan, fallback stabil, preload selektif.
- INP: route-based code splitting, tree shaking, lazy import fitur nonkritis, event handler ringan, minimalkan JS dan script pihak ketiga, React local state. CSS-first motion, tidak wajib WebGL/video autoplay atau library berat. Tidak menambah analytics tanpa persetujuan.
- CLS: width/height atau aspect-ratio gambar, ruang untuk preview dan status, fallback font, hindari penyisipan konten yang menggeser layout.
- Formspree tetap provider kontak. Tambahan CAPTCHA sesuai kebutuhan dan kemampuan provider, ukur dampak performa. Jangan meniadakan validasi atau proteksi spam untuk mengejar skor.
- Production build dengan minification, kompresi jaringan dan caching yang diuji. Hindari service worker/PWA pada V1.

## Caching dan deployment handoff

| Resource | Strategi |
| --- | --- |
| HTML/route data | Revalidation; konsistensi deploy atomik |
| JS/CSS dan aset dengan content hash | Long-term immutable |
| Gambar publik tanpa hash | Revalidation atau cache terkontrol |
| Font berversi | Long-term cache |
| Sitemap/robots | Revalidation |

Header aktual, aturan URL, HTTPS dan cache mengikuti [Deployment Strategy v3.0](panduan_deployment_strategy.md): Cloudflare Workers Static Assets. Konfigurasi belum diuji. Jangan memakai immutable pada URL yang isinya dapat berubah. Pastikan build baru tidak menyebabkan HTML lama merujuk aset hilang. Uji fresh load, navigasi client, refresh, dan 404.

## Tools dan kriteria verifikasi

Lighthouse, PageSpeed Insights, Chrome DevTools, Google Search Console, Rich Results Test. Periksa HTML statis tanpa JS, metadata absolut, heading/alt, sitemap, robots/noindex, status HTTP, social preview, ukuran transfer, cache, dan data field jika tersedia. Tidak ada audit saat ini. [Testing Strategy v2.9](panduan_testing_strategy.md) merinci pengujian otomatis dan manual serta release gates; pelaksanaan belum dilakukan.

## SP-01–SP-14

| ID | Aturan |
| --- | --- |
| SP-01 | Menggunakan Search-ready & Performance-first Architecture. |
| SP-02 | Mempertahankan static pre-rendering. |
| SP-03 | Menggunakan metadata unik untuk halaman publik. |
| SP-04 | Menghasilkan sitemap dari konten publik. |
| SP-05 | Menggunakan canonical URL yang konsisten. |
| SP-06 | Mendukung Open Graph dan social sharing. |
| SP-07 | Menggunakan structured data yang faktual. |
| SP-08 | Menargetkan Core Web Vitals kategori Good. |
| SP-09 | Mematuhi performance budget 900 KB. |
| SP-10 | Mengoptimalkan JavaScript, CSS, font dan gambar. |
| SP-11 | Menghindari indexing draft dan preview. |
| SP-12 | Menggunakan semantic HTML. |
| SP-13 | Melakukan audit performa sebelum deployment. |
| SP-14 | Mematuhi Design Freeze v2.0. |

## Referensi dan pekerjaan terbuka

- [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)
- [Google Search Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Web Vitals](https://web.dev/articles/vitals)
- [Google Search sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search robots meta](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)

Persetujuan mencakup spesifikasi SEO, metadata, sitemap, performance budget dan target, bukan implementasi. Penjelasan operasional pengukuran, escaping JSON-LD, robots/noindex dan cache merupakan klarifikasi teknis; tidak mengubah scope atau nilai desain. Origin produksi, akun hosting, aset OG, isi final, hasil audit, dan data field belum tersedia. [Testing Strategy v2.9](panduan_testing_strategy.md) disetujui; [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui; tahap berikutnya Development Roadmap v3.1.
