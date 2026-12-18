# Panduan QA, SEO, dan performa

- [Testing Strategy v2.9](#panduan-testing-strategy)
- [SEO & Performance v2.8](#panduan-seo-performance)

<a id="panduan-testing-strategy"></a>

## Testing Strategy v2.9

### Ringkasan praktis

Jalankan pemeriksaan kode, test, dan build selama pengembangan. Gunakan Vitest, React Testing Library, Playwright, axe, dan pemeriksaan manual. Release membutuhkan bukti kelulusan, coverage logika inti minimal 80% per metrik, serta penyelesaian bug Critical/High.

### Status dan tujuan

Disetujui pemilik pada 14 Desember 2026. Quality-first Testing Architecture melengkapi Design Freeze v2.0 dan keputusan teknis v2.1–v2.8. Tujuan: fungsi, konsistensi Silent Midnight, aksesibilitas (target WCAG 2.2 AA dan reduced motion), performa, keandalan, keamanan dan integritas konten. Pengujian dilakukan sepanjang development. Persetujuan strategi dan checklist release 10/10 yang dicentang pada simulasi merupakan persetujuan kriteria, bukan bukti kelulusan. Belum ada repository, test suite, hasil build, audit atau pengiriman nyata.

### Lapisan dan tooling

| Level | Tool / metode | Fokus |
| --- | --- | --- |
| Static analysis | ESLint, Prettier check, TypeScript strict/typegen | Kualitas kode, format, tipe termasuk tipe rute |
| Unit | Vitest, environment Node | Fungsi murni, validasi, pengolahan konten, SEO |
| Component | Vitest, jsdom, React Testing Library | Perilaku komponen melalui role, label dan accessible name |
| Integration | Vitest dan adapter/mock | Hubungan modul, respons provider, error |
| End-to-end | Playwright | Alur pengguna pada production build, routing, responsif dan browser |
| Visual regression | Playwright screenshot comparison | Perubahan dari baseline implementasi yang disetujui |
| Accessibility | axe-core (integrasi Playwright bila dibutuhkan) + manual | Audit otomatis, keyboard, pembaca layar, kontras, reflow |
| Performance / SEO | Lighthouse, DevTools, pemeriksaan HTML dan jaringan | Target v2.8 dan metadata |

Testing pyramid: prioritaskan banyak pengujian logika kecil yang cepat; browser test untuk alur kritis; manual untuk hal yang tidak cukup ditentukan otomatis. Tidak perlu Jest, Cypress, Selenium atau framework test tambahan tanpa alasan. Versi paket dan script aktual ditentukan saat inisialisasi; konfigurasi kompatibilitas belum diuji. Tooling pengembangan tidak masuk bundle produksi.

### Struktur pengujian

```text
portfolio/
├── app/
├── tests/
│   ├── unit/             # contact.validation.test.ts, content.test.ts, seo.test.ts
│   ├── components/       # Button.test.tsx, Navbar.test.tsx, ProjectShowcase.test.tsx, ContactForm.test.tsx
│   ├── integration/      # contact.service.test.ts
│   ├── e2e/              # navigation.spec.ts, projects.spec.ts, contact.spec.ts, responsive.spec.ts
│   ├── accessibility/
│   ├── visual/
│   ├── fixtures/
│   └── setup.ts
├── vitest.config.ts
└── playwright.config.ts
```

Alias `~/` konsisten dengan aplikasi. Fixture sintetis dipisahkan dari konten publik dan tidak boleh disertakan dalam production build atau public/. Test route dengan data fixture pada build khusus QA, lalu uji kembali artefak kandidat rilis menggunakan konten publik yang valid. Jangan mengirim pesan asli pada setiap eksekusi CI. Buat file secara bertahap sesuai kebutuhan.

### Master test scenario

Prioritas skenario P0 = kritis, P1 = penting; prioritas test berbeda dari severity bug aktual. Seluruh status awal Not run. Bukti pengujian belum tersedia.

| ID | Kategori | Kriteria lulus | Prioritas | Status |
| --- | --- | --- | --- | --- |
| TC-01 | Functional | Navbar/CTA menuju anchor yang benar; heading tidak tertutup navbar | P0 | Not run |
| TC-02 | Functional | Menu mobile buka/tutup, Escape dan fokus kembali dengan benar | P0 | Not run |
| TC-03 | Functional | Thumbnail memilih preview yang tepat, indikator pilihan dan keyboard | P1 | Not run |
| TC-04 | Functional | Detail karya publik dan tombol kembali ke karya berfungsi | P0 | Not run |
| TC-05 | Routing | Direct URL, refresh, Back/Forward dan scroll restoration benar | P0 | Not run |
| TC-06 | Routing | URL/slug tidak valid: UI 404 dan HTTP 404 untuk akses langsung di hosting | P0 | Not run |
| TC-07 | Contact | Validasi nama, email dan pesan mengikuti v2.7, termasuk batas/whitespace | P0 | Not run |
| TC-08 | Contact | Submission nyata diterima provider, notifikasi masuk inbox, Reply-To benar | P0 | Not run |
| TC-09 | Contact | Network error, rate limit, timeout, double submit; input dipertahankan, tidak retry otomatis | P0 | Not run |
| TC-10 | Contact | Form ID kosong menampilkan unavailable, tidak menampilkan sukses palsu | P0 | Not run |
| TC-11 | Accessibility | Alur utama keyboard, focus-visible, fokus logis tanpa trap | P0 | Not run |
| TC-12 | Accessibility | Label, heading, alt, landmark dan status dapat dipahami pembaca layar | P0 | Not run |
| TC-13 | Accessibility | Reduced motion meniadakan gerakan yang tidak perlu, fungsi tetap tersedia | P1 | Not run |
| TC-14 | Visual | Warna, typography, grid, komponen, state dan token mengikuti baseline | P1 | Not run |
| TC-15 | Visual | Ilustrasi dan brush tidak mendominasi identitas atau karya | P1 | Not run |
| TC-16 | Responsive | Tidak ada overflow horizontal yang tidak semestinya | P0 | Not run |
| TC-17 | Responsive | Layout desktop/tablet/mobile dan batas breakpoint sesuai v1.6 | P1 | Not run |
| TC-18 | Content | Tidak ada karya fiktif, klaim tidak terkonfirmasi, draft privat atau tautan palsu | P0 | Not run |
| TC-19 | SEO | HTML awal, title/description, canonical, sitemap, robots, JSON-LD dan OG benar | P1 | Not run |
| TC-20 | Performance | Budget transfer awal dan target Lighthouse v2.8 diuji | P1 | Not run |
| TC-21 | Security | Tidak ada kredensial atau data privat pada repository publik, HTML, bundle, payload atau aset | P0 | Not run |
| TC-22 | Accessibility | Kontras teks/nonteks, reflow 320 CSS px dan pembesaran teks 200% | P0 | Not run |
| TC-23 | Content | Section tanpa data disembunyikan sesuai aturan; tidak ada anchor mati | P1 | Not run |
| TC-24 | SEO | Preview tidak ditargetkan untuk indexing dan status HTTP tepat | P1 | Not run |

### Unit, component dan integration testing

Fungsi inti: validasi form termasuk input batas dan tidak valid, ID/slug duplikat, referensi proyek, pemilihan konten publik, URL dan metadata, adapter kontak. Component tests: semantik link vs button, disabled/loading, label/error/status, menu dan fokus, ProjectShowcase manual, ContactForm dan retry eksplisit. Test berdasarkan perilaku pengguna, bukan nama class CSS. Pisahkan environment Node untuk fungsi murni dan jsdom untuk komponen; jsdom bukan pengganti layout browser.

Contoh rancangan unit test (fungsi target belum diimplementasikan):

```ts
import { describe, expect, it } from "vitest";
import { validateContact } from "~/features/contact/contact.validation";

describe("Contact validation", () => {
  it("menolak alamat email tidak valid", () => {
    const errors = validateContact({
      name: "Pengunjung",
      email: "email-invalid",
      message: "Saya ingin berdiskusi.",
    });
    expect(errors.email).toBeDefined();
  });
});
```

Contact: mock sukses, validation error, rate limit, timeout, network error dan konfigurasi kosong. Uji anti-double-submit dan input dipertahankan ketika gagal/status tidak pasti. Uji provider nyata secara terkontrol dengan persetujuan, data uji nonprivat, form yang dikonfigurasi, dashboard, notifikasi inbox, Reply-To dan spam protection. Penerimaan submission tidak membuktikan notifikasi masuk. Ikuti [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration).

### Browser, responsive dan visual regression

Urutan pengujian mengikuti pembaruan roadmap yang diminta pemilik pada 15 Desember 2026. Tahap 2–6 memprioritaskan fungsi, visual dan aksesibilitas desktop. Pemeriksaan khusus tablet/mobile diselesaikan pada Tahap 7A, lalu seluruh alur diuji kembali pada desktop/tablet/mobile di Tahap 7B. Kriteria yang ditunda tetap berstatus belum diverifikasi sampai dijalankan. Semua kriteria responsif dan QA wajib dipenuhi sebelum publikasi.

Alur E2E utama: beranda -> Lihat Karya -> studi kasus -> kembali ke galeri -> kontak -> status pengiriman. Test direct URL dan refresh, keyboard, Back/Forward, thumbnail, error, empty section. Jalankan terhadap production build menggunakan static server representatif; uji ulang pada preview/hosting produksi karena status HTTP dan header bergantung konfigurasi hosting. Verifikasi HTML dan metadata awal tanpa JavaScript; interaksi tertentu tetap membutuhkan JavaScript.

Viewport CSS px acuan: 320, 390, 767, 768, 1023, 1024, 1440, 1920 pada basis font default. Periksa batas 767/768 dan 1023/1024 serta pembesaran teks. Grid 4/8/12 dan galeri maksimal 1/2/3 mengikuti layout. Chromium, Firefox, WebKit; lakukan smoke test pada perangkat Android/iOS nyata jika tersedia, catat keterbatasan jika tidak. Tidak perlu mengalikan setiap kombinasi secara membabi buta; alur kritis lintas browser, breakpoint/visual dengan matriks representatif, dan pemeriksaan manual perangkat. 

Visual comparison menggunakan `toHaveScreenshot()` dengan baseline dari implementasi yang sudah ditinjau dan disetujui, bukan gambar mockup AI. Stabilkan environment, browser, viewport, font, data dan motion; tunggu font/aset siap; periksa diff dan jangan memperbarui baseline hanya untuk membuat test lulus. Perubahan desain mengikuti DF-01–DF-08.

### Accessibility dan performa

Audit axe-core ditambah pemeriksaan manual: landmark/heading, label, accessible name, status pembaca layar (NVDA/VoiceOver sesuai perangkat), keyboard, fokus dan target sentuh, kontras pada semua state/gradien, reflow 320 CSS px, resize teks 200%, reduced motion. Otomatisasi tidak cukup untuk membuktikan WCAG 2.2 AA. Temuan aksesibilitas yang melanggar kriteria wajib harus diperbaiki.

| Metrik | Target |
| --- | --- |
| LCP field p75 | ≤ 2,5 detik |
| INP field p75 | ≤ 200 ms |
| CLS field p75 | ≤ 0,1 |
| Lighthouse Performance | ≥ 90 |
| Accessibility / SEO / Best Practices | ≥ 95 masing-masing |
| Initial transfer | ≤ 900 KB dan sub-budget v2.8 (gambar/font ≤ 600 KB) |

Audit lab minimal 3 run dengan kondisi konsisten, gunakan median; ikuti definisi transfer, kategori dan metode [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance). Ukur pada halaman representatif, mobile/desktop. Data field p75 bila belum tersedia dicatat belum terukur, bukan lulus/gagal. TBT lab dapat membantu diagnosis tetapi bukan INP field. 

Coverage untuk modul logika inti (validasi, content, SEO generator, adapter kontak): statements, branches, functions, lines masing-masing ≥80%. Tetapkan include yang eksplisit dan konsisten, bukan threshold seluruh presentasi dekoratif. Vitest coverage V8 atau Istanbul. Coverage tidak menggantikan skenario kritis atau pemeriksaan manual. Jangan menurunkan threshold atau mengecualikan kode inti sekadar untuk lulus.

### Severity, bukti dan quality gate

| Severity | Contoh | Release |
| --- | --- | --- |
| Critical / P0 | Website gagal dibuka, kebocoran rahasia | Blokir |
| High / P1 | Form gagal, navigasi rusak | Blokir |
| Medium / P2 | Inkonsistensi visual minor | Evaluasi dan persetujuan |
| Low / P3 | Kosmetik kecil | Backlog bila bukan pelanggaran wajib |

Setiap test record memuat ID, build/commit, environment, browser/viewport bila relevan, langkah, expected/actual, status Not run/Pass/Fail/Blocked (atau N/A dengan alasan dan persetujuan), bukti, severity jika gagal, tindak lanjut/retest. Simpan log/screenshot tanpa informasi privat atau secret. Kriteria wajib tidak dapat diabaikan melalui klasifikasi kosmetik.

Pipeline: `npm ci` -> lint/format check/typegen/typecheck -> unit/component/integration + coverage -> validasi konten dan production build -> E2E/responsive/visual/axe -> performance audit -> manual release review -> persetujuan release. GitHub Actions menjadi pengendali CI/CD sesuai [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy); workflow, konfigurasi hosting dan rollback belum diimplementasikan. Status preview, HTTPS, cache, direct URL, 404 dan metadata diperiksa pada hosting preview dan smoke test produksi. Jangan menandai gate lulus tanpa bukti.

### Definition of Done

Checklist ini disetujui sebagai kriteria (10/10 pada simulasi); semua status pengujian aktual masih Not run/Blocked sampai implementasi tersedia.

- [ ] Linting, type checking dan production build lulus.
- [ ] Seluruh test case kritis lulus; skenario penting dan kriteria wajib dipenuhi.
- [ ] Tidak ada bug Critical atau High terbuka.
- [ ] Layout responsif dan visual telah ditinjau.
- [ ] Pemeriksaan aksesibilitas otomatis dan manual selesai, temuan wajib diselesaikan.
- [ ] Formspree dan penerimaan email telah diverifikasi.
- [ ] Konten asli, lisensi aset dan tautan telah diperiksa.
- [ ] Metadata, sitemap, indexing dan HTTP 404 benar.
- [ ] Performance budget dan target audit terpenuhi; field yang belum tersedia dicatat terpisah.
- [ ] Tidak ada kredensial atau data privat dalam build.

### QA-01–QA-14

| ID | Aturan |
| --- | --- |
| QA-01 | Menggunakan Quality-first Testing Architecture. |
| QA-02 | Melakukan linting dan type checking. |
| QA-03 | Menggunakan Vitest untuk unit testing. |
| QA-04 | Menggunakan React Testing Library untuk component testing. |
| QA-05 | Menggunakan Playwright untuk end-to-end testing. |
| QA-06 | Memisahkan mock test dari pengujian kontak nyata. |
| QA-07 | Melakukan responsive dan cross-browser testing. |
| QA-08 | Melakukan visual regression testing. |
| QA-09 | Menggabungkan accessibility testing otomatis dan manual. |
| QA-10 | Menguji performance budget v2.8. |
| QA-11 | Tidak memublikasikan fixture, draft, dan kredensial. |
| QA-12 | Mencatat hasil test, severity dan bukti pengujian. |
| QA-13 | Memenuhi Definition of Done sebelum publikasi. |
| QA-14 | Mematuhi Design Freeze v2.0. |

### Referensi dan pekerjaan terbuka

[Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Project Architecture v2.2](panduan_project_architecture.md#panduan-project-architecture), [Routing v2.3](panduan_project_architecture.md#panduan-routing-system), [Content v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture), [Design System Implementation v2.5](panduan_design_finalization.md#panduan-design-system-implementation), [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management), [Contact v2.7](panduan_project_architecture.md#panduan-contact-integration), [SEO & Performance v2.8](panduan_testing_strategy.md#panduan-seo-performance), [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization).

Referensi tooling: [Vitest](https://vitest.dev/guide/), [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), [Playwright](https://playwright.dev/docs/intro), [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots), [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Lighthouse](https://developer.chrome.com/docs/lighthouse/).

Persetujuan strategi bukan bukti hasil. Versi paket, test suite, data/asset asli, akun dan konfigurasi kontak, hosting, domain, hasil test serta bukti audit masih diperlukan. [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui; [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui; quality gates digunakan sejak M01, laporan QA aktual tetap terpisah. Tidak ada perubahan token desain, scope V1, target performa atau provider kontak pada pembaruan ini.

<a id="panduan-seo-performance"></a>

## SEO & Performance v2.8

### Ringkasan praktis

Siapkan metadata, canonical, sitemap, robots, dan informasi berbagi. Target transfer awal maksimal 900 KB, termasuk gambar/font maksimal 600 KB. Ukur Web Vitals dan Lighthouse sesuai metode di bawah.

### Status dan tujuan

Disetujui pemilik pada 14 Desember 2026: Search-ready & Performance-first Architecture. Melengkapi baseline [Design Freeze v2.0](panduan_design_finalization.md#panduan-design-finalization), [Technology Stack v2.1](panduan_project_architecture.md#panduan-technology-stack), [Routing System v2.3](panduan_project_architecture.md#panduan-routing-system), [Data & Content Architecture v2.4](panduan_konten_personal_branding.md#panduan-data-content-architecture), [Asset Management v2.6](panduan_konten_personal_branding.md#panduan-asset-management) dan [Contact Integration v2.7](panduan_project_architecture.md#panduan-contact-integration). Identitas Silent Midnight tetap. Target dan contoh di bawah merupakan spesifikasi, bukan hasil audit, jaminan ranking atau pengindeksan. Domain, aset, konten final, hosting dan build belum tersedia.

### Arsitektur SEO

- Static pre-rendering dengan React Router Framework Mode, `ssr: false`: HTML dan metadata awal tersedia tanpa menunggu hydration. Semua URL karya publik didaftarkan saat build dari `publishedProjects`; HTML dan route data berasal dari konten yang sama. Tidak ada server action/headers pada runtime statis.
- Beranda `/` dan setiap `/karya/:slug` publik punya metadata unik. Gunakan URL absolut canonical, aturan trailing slash konsisten dengan hosting, redirect untuk URL yang berubah, dan tautan internal valid.
- `app/content/site.ts` menyimpan konfigurasi publik situs (nama dan origin produksi). `app/lib/seo.ts` menghasilkan metadata, `scripts/generate-seo.ts` menyiapkan sitemap dan robots sesuai environment. Modul yang dijalankan saat build harus bebas DOM dan import yang hanya diproses bundler. Nama file merupakan rancangan; belum dibuat. Jangan membocorkan draft atau rahasia dalam metadata.
- Metadata dimasukkan ke HTML setiap halaman saat build, bukan hanya diubah setelah mount. Periksa HTML output, termasuk navigasi client. `build/client/` adalah artefak deployment, bukan sumber yang diedit manual.

### Metadata dan social sharing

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

### Sitemap, robots, indexing, error

- Sitemap XML dibangkitkan saat build dari beranda dan URL konkret `publishedProjects`, memakai canonical absolut. XML di-escape, tidak menyertakan hash section, draft, placeholder, 404 atau URL redirect. `lastmod` hanya jika tanggal perubahan benar-benar diketahui. Periksa XML dan status HTTP tiap URL.
- `robots.txt` produksi mengizinkan crawling halaman publik dan menunjuk sitemap pada origin produksi. `public/robots.txt` dapat menjadi template; proses build menghasilkan versi environment yang benar, bukan dua sumber konflik. Contoh `Sitemap: https://portfolio.example/sitemap.xml` hanya contoh. Jangan menayangkan placeholder origin.
- Preview/staging: gunakan proteksi akses bila konten privat; untuk preview publik yang tidak ingin terindeks, gunakan `noindex` melalui HTML atau header dan izinkan crawler membaca instruksi itu. Jangan mengandalkan robots.txt sebagai proteksi privasi atau satu-satunya cara mencegah indexing. Draft privat tidak boleh masuk build.
- HTTP 404 pada direct request untuk rute/slug tidak valid harus diverifikasi di hosting. Jangan menerapkan fallback 200 menyeluruh. Catch-all React bukan penentu status HTTP static hosting. Error page tidak masuk sitemap dan tidak ditargetkan indexing. Konfigurasi artefak 404 dan static hosting mengikuti [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy); uji HTTP aktual.
- Google Search Console dan sitemap submission digunakan setelah domain produksi tersedia. Tidak ada jaminan indexing atau ranking.

### Structured data dan semantic HTML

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

### Target Core Web Vitals dan Lighthouse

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

### Performance budget

| Kategori | Maksimum transfer awal |
| --- | ---: |
| Gambar dan font (AM v2.6) | 600 KB |
| JavaScript | 180 KB |
| CSS | 40 KB |
| HTML dan initial route data | 50 KB |
| Resource lainnya | 30 KB |
| Total | 900 KB |

Batas per kategori tetap berlaku meskipun total di bawah 900 KB. Ukur cold-cache dari production build yang disajikan dengan kompresi representatif, jumlahkan body resource yang ditransfer setelah kompresi jaringan (KB = 1000 bytes untuk konsistensi pengukuran; jangan campur decoded size dan transfer headers). Termasuk resource pihak ketiga yang dimuat pada awal, tidak termasuk resource yang baru dipicu interaksi/scroll. Gambar dan font tidak dihitung ganda. Catat viewport, DPR, jaringan, versi build, kondisi cache, batas fase awal pengukuran yang konsisten dan resource yang terhitung. Aset inline dihitung pada resource pembawanya, tanpa hitung ganda. Ukur beranda dan halaman studi kasus representatif; batas aset per varian tetap mengikuti AM v2.6. Target bukan hasil ukur aktual. Catat pelanggaran, optimalkan, uji kembali; pengecualian perlu persetujuan. Jangan mengurangi aksesibilitas atau mengubah baseline visual diam-diam.

### Optimasi

- LCP: HTML statis, hero/gambar responsif dengan dimensi, hindari lazy load untuk kandidat LCP, priority selektif setelah pengukuran. Font WOFF2 sesuai lisensi, subset/weight sesuai kebutuhan, fallback stabil, preload selektif.
- INP: route-based code splitting, tree shaking, lazy import fitur nonkritis, event handler ringan, minimalkan JS dan script pihak ketiga, React local state. CSS-first motion, tidak wajib WebGL/video autoplay atau library berat. Tidak menambah analytics tanpa persetujuan.
- CLS: width/height atau aspect-ratio gambar, ruang untuk preview dan status, fallback font, hindari penyisipan konten yang menggeser layout.
- Formspree tetap provider kontak. Tambahan CAPTCHA sesuai kebutuhan dan kemampuan provider, ukur dampak performa. Jangan meniadakan validasi atau proteksi spam untuk mengejar skor.
- Production build dengan minification, kompresi jaringan dan caching yang diuji. Hindari service worker/PWA pada V1.

### Caching dan deployment handoff

| Resource | Strategi |
| --- | --- |
| HTML/route data | Revalidation; konsistensi deploy atomik |
| JS/CSS dan aset dengan content hash | Long-term immutable |
| Gambar publik tanpa hash | Revalidation atau cache terkontrol |
| Font berversi | Long-term cache |
| Sitemap/robots | Revalidation |

Header aktual, aturan URL, HTTPS dan cache mengikuti [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy): Cloudflare Workers Static Assets. Konfigurasi belum diuji. Jangan memakai immutable pada URL yang isinya dapat berubah. Pastikan build baru tidak menyebabkan HTML lama merujuk aset hilang. Uji fresh load, navigasi client, refresh, dan 404.

### Tools dan kriteria verifikasi

Lighthouse, PageSpeed Insights, Chrome DevTools, Google Search Console, Rich Results Test. Periksa HTML statis tanpa JS, metadata absolut, heading/alt, sitemap, robots/noindex, status HTTP, social preview, ukuran transfer, cache, dan data field jika tersedia. Tidak ada audit saat ini. [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) merinci pengujian otomatis dan manual serta release gates; pelaksanaan belum dilakukan.

### SP-01–SP-14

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

### Referensi dan pekerjaan terbuka

- [React Router pre-rendering](https://reactrouter.com/how-to/pre-rendering)
- [Google Search Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Web Vitals](https://web.dev/articles/vitals)
- [Google Search sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google Search robots meta](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)
- [Google ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/)

Persetujuan mencakup spesifikasi SEO, metadata, sitemap, performance budget dan target, bukan implementasi. Penjelasan operasional pengukuran, escaping JSON-LD, robots/noindex dan cache merupakan klarifikasi teknis; tidak mengubah scope atau nilai desain. Origin produksi, akun hosting, aset OG, isi final, hasil audit, dan data field belum tersedia. [Testing Strategy v2.9](panduan_testing_strategy.md#panduan-testing-strategy) disetujui; [Deployment Strategy v3.0](panduan_project_architecture.md#panduan-deployment-strategy) disetujui; tahap berikutnya Development Roadmap v3.1.
