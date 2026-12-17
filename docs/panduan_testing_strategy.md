# Testing Strategy v2.9

## Ringkasan praktis

Jalankan pemeriksaan kode, test, dan build selama pengembangan. Gunakan Vitest, React Testing Library, Playwright, axe, dan pemeriksaan manual. Release membutuhkan bukti kelulusan, coverage logika inti minimal 80% per metrik, serta penyelesaian bug Critical/High.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan tujuan

Disetujui pemilik pada 14 Desember 2026. Quality-first Testing Architecture melengkapi Design Freeze v2.0 dan keputusan teknis v2.1–v2.8. Tujuan: fungsi, konsistensi Silent Midnight, aksesibilitas (target WCAG 2.2 AA dan reduced motion), performa, keandalan, keamanan dan integritas konten. Pengujian dilakukan sepanjang development. Persetujuan strategi dan checklist release 10/10 yang dicentang pada simulasi merupakan persetujuan kriteria, bukan bukti kelulusan. Belum ada repository, test suite, hasil build, audit atau pengiriman nyata.

## Lapisan dan tooling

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

## Struktur pengujian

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

## Master test scenario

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

## Unit, component dan integration testing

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

Contact: mock sukses, validation error, rate limit, timeout, network error dan konfigurasi kosong. Uji anti-double-submit dan input dipertahankan ketika gagal/status tidak pasti. Uji provider nyata secara terkontrol dengan persetujuan, data uji nonprivat, form yang dikonfigurasi, dashboard, notifikasi inbox, Reply-To dan spam protection. Penerimaan submission tidak membuktikan notifikasi masuk. Ikuti [Contact Integration v2.7](panduan_contact_integration.md).

## Browser, responsive dan visual regression

Urutan pengujian mengikuti pembaruan roadmap yang diminta pemilik pada 15 Desember 2026. Tahap 2–6 memprioritaskan fungsi, visual dan aksesibilitas desktop. Pemeriksaan khusus tablet/mobile diselesaikan pada Tahap 7A, lalu seluruh alur diuji kembali pada desktop/tablet/mobile di Tahap 7B. Kriteria yang ditunda tetap berstatus belum diverifikasi sampai dijalankan. Semua kriteria responsif dan QA wajib dipenuhi sebelum publikasi.

Alur E2E utama: beranda -> Lihat Karya -> studi kasus -> kembali ke galeri -> kontak -> status pengiriman. Test direct URL dan refresh, keyboard, Back/Forward, thumbnail, error, empty section. Jalankan terhadap production build menggunakan static server representatif; uji ulang pada preview/hosting produksi karena status HTTP dan header bergantung konfigurasi hosting. Verifikasi HTML dan metadata awal tanpa JavaScript; interaksi tertentu tetap membutuhkan JavaScript.

Viewport CSS px acuan: 320, 390, 767, 768, 1023, 1024, 1440, 1920 pada basis font default. Periksa batas 767/768 dan 1023/1024 serta pembesaran teks. Grid 4/8/12 dan galeri maksimal 1/2/3 mengikuti layout. Chromium, Firefox, WebKit; lakukan smoke test pada perangkat Android/iOS nyata jika tersedia, catat keterbatasan jika tidak. Tidak perlu mengalikan setiap kombinasi secara membabi buta; alur kritis lintas browser, breakpoint/visual dengan matriks representatif, dan pemeriksaan manual perangkat. 

Visual comparison menggunakan `toHaveScreenshot()` dengan baseline dari implementasi yang sudah ditinjau dan disetujui, bukan gambar mockup AI. Stabilkan environment, browser, viewport, font, data dan motion; tunggu font/aset siap; periksa diff dan jangan memperbarui baseline hanya untuk membuat test lulus. Perubahan desain mengikuti DF-01–DF-08.

## Accessibility dan performa

Audit axe-core ditambah pemeriksaan manual: landmark/heading, label, accessible name, status pembaca layar (NVDA/VoiceOver sesuai perangkat), keyboard, fokus dan target sentuh, kontras pada semua state/gradien, reflow 320 CSS px, resize teks 200%, reduced motion. Otomatisasi tidak cukup untuk membuktikan WCAG 2.2 AA. Temuan aksesibilitas yang melanggar kriteria wajib harus diperbaiki.

| Metrik | Target |
| --- | --- |
| LCP field p75 | ≤ 2,5 detik |
| INP field p75 | ≤ 200 ms |
| CLS field p75 | ≤ 0,1 |
| Lighthouse Performance | ≥ 90 |
| Accessibility / SEO / Best Practices | ≥ 95 masing-masing |
| Initial transfer | ≤ 900 KB dan sub-budget v2.8 (gambar/font ≤ 600 KB) |

Audit lab minimal 3 run dengan kondisi konsisten, gunakan median; ikuti definisi transfer, kategori dan metode [SEO & Performance v2.8](panduan_seo_performance.md). Ukur pada halaman representatif, mobile/desktop. Data field p75 bila belum tersedia dicatat belum terukur, bukan lulus/gagal. TBT lab dapat membantu diagnosis tetapi bukan INP field. 

Coverage untuk modul logika inti (validasi, content, SEO generator, adapter kontak): statements, branches, functions, lines masing-masing ≥80%. Tetapkan include yang eksplisit dan konsisten, bukan threshold seluruh presentasi dekoratif. Vitest coverage V8 atau Istanbul. Coverage tidak menggantikan skenario kritis atau pemeriksaan manual. Jangan menurunkan threshold atau mengecualikan kode inti sekadar untuk lulus.

## Severity, bukti dan quality gate

| Severity | Contoh | Release |
| --- | --- | --- |
| Critical / P0 | Website gagal dibuka, kebocoran rahasia | Blokir |
| High / P1 | Form gagal, navigasi rusak | Blokir |
| Medium / P2 | Inkonsistensi visual minor | Evaluasi dan persetujuan |
| Low / P3 | Kosmetik kecil | Backlog bila bukan pelanggaran wajib |

Setiap test record memuat ID, build/commit, environment, browser/viewport bila relevan, langkah, expected/actual, status Not run/Pass/Fail/Blocked (atau N/A dengan alasan dan persetujuan), bukti, severity jika gagal, tindak lanjut/retest. Simpan log/screenshot tanpa informasi privat atau secret. Kriteria wajib tidak dapat diabaikan melalui klasifikasi kosmetik.

Pipeline: `npm ci` -> lint/format check/typegen/typecheck -> unit/component/integration + coverage -> validasi konten dan production build -> E2E/responsive/visual/axe -> performance audit -> manual release review -> persetujuan release. GitHub Actions menjadi pengendali CI/CD sesuai [Deployment Strategy v3.0](panduan_deployment_strategy.md); workflow, konfigurasi hosting dan rollback belum diimplementasikan. Status preview, HTTPS, cache, direct URL, 404 dan metadata diperiksa pada hosting preview dan smoke test produksi. Jangan menandai gate lulus tanpa bukti.

## Definition of Done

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

## QA-01–QA-14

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

## Referensi dan pekerjaan terbuka

[Technology Stack v2.1](panduan_technology_stack.md), [Project Architecture v2.2](panduan_project_architecture.md), [Routing v2.3](panduan_routing_system.md), [Content v2.4](panduan_data_content_architecture.md), [Design System Implementation v2.5](panduan_design_system_implementation.md), [Asset Management v2.6](panduan_asset_management.md), [Contact v2.7](panduan_contact_integration.md), [SEO & Performance v2.8](panduan_seo_performance.md), [Design Freeze v2.0](panduan_design_finalization.md).

Referensi tooling: [Vitest](https://vitest.dev/guide/), [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/), [Playwright](https://playwright.dev/docs/intro), [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots), [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Lighthouse](https://developer.chrome.com/docs/lighthouse/).

Persetujuan strategi bukan bukti hasil. Versi paket, test suite, data/asset asli, akun dan konfigurasi kontak, hosting, domain, hasil test serta bukti audit masih diperlukan. [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui; [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui; quality gates digunakan sejak M01, laporan QA aktual tetap terpisah. Tidak ada perubahan token desain, scope V1, target performa atau provider kontak pada pembaruan ini.
