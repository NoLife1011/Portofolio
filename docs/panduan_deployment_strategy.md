# Deployment Strategy v3.0

Catatan lingkup 17 Desember 2026: publikasi dihapus dari roadmap aktif atas arahan pemilik. Panduan ini dipertahankan sebagai referensi untuk kemungkinan pekerjaan setelah Tahap 7B dan bukan izin menjalankan deployment. Tunggu arahan baru pemilik.

## Ringkasan praktis

Hosting yang disetujui adalah Cloudflare Workers Static Assets dengan GitHub Actions. Verifikasi preview, routing, HTTP 404, cache, dan keamanan. Release produksi memerlukan persetujuan pemilik dan prosedur rollback.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan batas persetujuan

Disetujui pemilik pada 14 Desember 2026: **Static-first & Quality-gated Deployment**. Cloudflare Workers Static Assets (assets-only) menjadi hosting awal; Wrangler dan GitHub Actions menjadi tooling deployment; GitHub Flow, local/preview/production, persetujuan manual, HTTPS, HTTP 404, caching, versioning, rollback dan smoke test mengikuti DEP-01–DEP-14. Seluruh 10 poin pada checklist kesiapan disetujui sebagai kriteria, bukan bukti deployment atau hasil QA. Simulasi rollback bukan deployment nyata. Design Freeze v2.0, seluruh token, scope V1, static pre-rendering, provider Formspree, performance budget dan target QA tidak berubah.

Cloudflare dipilih atas Vercel dan Netlify karena sesuai dengan penyajian statis melalui CDN tanpa runtime aplikasi. Berdasarkan dokumentasi layanan saat pembahasan, request aset statis tidak dikenakan biaya; domain, layanan tambahan, penggunaan nonstatis, dan perubahan paket dapat menimbulkan biaya. Verifikasi kembali batas dan ketentuan ketika akun disiapkan. Tidak ada pembelian domain, pembuatan akun, atau deployment pada pembaruan ini.

## Arsitektur dan environment

Source lokal -> GitHub -> CI/test/build -> preview -> persetujuan release -> Cloudflare Workers Static Assets -> domain HTTPS. Formspree menangani submission terpisah. Tidak ada backend aplikasi baru, database, atau VPS.

| Environment | Konten dan akses | Kontak | Indexing |
| --- | --- | --- | --- |
| Development | Lokal; fixture terpisah | Mock | Tidak publik |
| Preview/staging | Worker terpisah; hanya data aman, akses terkontrol jika diperlukan | Form uji | noindex; bukan kontrol kerahasiaan |
| Production | Konten publik terkonfirmasi; domain canonical | Form resmi | Diizinkan |

Gunakan Access atau autentikasi lain jika perlu membatasi preview. Jangan menaruh rahasia di artefak apa pun. Fixture sintetis untuk QA terisolasi, tidak disertakan dalam build produksi. noindex preview melalui X-Robots-Tag dan/atau meta robots; jangan mengandalkan robots.txt untuk menyembunyikan data. Jangan biarkan alternatif workers.dev terindeks sebagai duplikat produksi; nonaktifkan URL alternatif jika tidak dibutuhkan, atau gunakan redirect/noindex yang diuji. Canonical, sitemap, robots, contact form ID dan header harus sesuai environment. Tidak ada domain final: farrelrp.com, farrelrp.dev (favorit rekomendasi), dan farrelrp.id hanya kandidat; harga/ketersediaan belum diperiksa. Domain resmi tidak dipilih melalui persetujuan strategi ini.

## Git dan release

GitHub Flow: `main` stabil; `feature/*`, `fix/*`, `docs/*`, `hotfix/*` untuk perubahan; pull request, review, CI, merge. Conventional Commits (misalnya `feat: implement project showcase`). Main tidak otomatis dipublikasikan. Gunakan satu pengendali deployment: GitHub Actions; nonaktifkan auto-deploy yang dapat melewati gate.

Rencana workflow:

```text
.github/workflows/
  ci.yml
  deploy-preview.yml
  deploy-production.yml
wrangler.jsonc
```

CI: npm ci -> lint/format/typegen/typecheck -> unit/component/integration dan coverage -> validasi konten + production build -> E2E/responsive/visual/axe -> Lighthouse dan resource budget -> deploy preview -> review visual, accessibility, live contact dan HTTP -> persetujuan release pemilik -> deploy production -> smoke test. Ikuti [Testing Strategy v2.9](panduan_testing_strategy.md), termasuk 24 test cases, coverage logika inti >=80% setiap metrik dan tidak ada bug Critical/High. Tidak boleh melompati gate karena merge berhasil.

Produksi menggunakan workflow_dispatch yang hanya menerima commit/ref terverifikasi. Batasi ref/branch dan hak akses workflow, verifikasi commit SHA, status gate, bukti review, konfigurasi, dan artefak sebelum menjalankan deploy. Gunakan GitHub environment protection/required reviewer apabila plan dan visibilitas repo mendukung; apabila tidak, dokumentasikan persetujuan pemilik dan validasi ref secara eksplisit di workflow. Hindari credential exposure pada PR tidak tepercaya; secrets hanya pada job deployment yang sah. Serialisasi deployment produksi agar release tidak saling menimpa. Simpan build yang disetujui atau hasil rebuild yang divalidasi ulang bila environment berubah; jangan mengasumsikan hasil preview identik dengan production. Formspree produksi diuji dengan submission terkontrol dan inbox yang diizinkan sebelum release final, kemudian smoke test setelah deployment.

## Build dan routing statis

Target `build/client/` dari React Router Framework Mode, `ssr: false`, pre-render URL konkret. Pertahankan semua file data navigasi dan aset hasil framework; tidak perlu server runtime. `404.html` harus benar-benar dibuat saat build/post-build dan berfungsi mandiri pada akses langsung (tautan kembali, metadata error, referensi aset absolut atau sesuai origin). Jangan mengandalkan catch-all UI untuk menentukan HTTP status. Konfigurasi ilustratif, belum diuji:

```jsonc
{
  "name": "farrel-portfolio",
  "compatibility_date": "2026-12-14",
  "assets": {
    "directory": "./build/client",
    "not_found_handling": "404-page",
    "html_handling": "drop-trailing-slash"
  }
}
```

Nama Worker, tanggal kompatibilitas dan path aktual diverifikasi saat inisialisasi. Preview punya Worker dan konfigurasi sendiri; pastikan konfigurasi yang dirujuk Wrangler memuat directory hasil build yang tepat. Gunakan `wrangler deploy` melalui CI hanya setelah gate. Daftarkan custom domain dan HTTPS saat zona DNS tersedia; verifikasi redirect dan sertifikat.

| Request | Ekspektasi |
| --- | --- |
| `/` | 200 beranda |
| `/karya/[slug-publik]` | 200, HTML unik |
| `/karya/[slug-publik]/` | Redirect canonical tanpa trailing slash |
| `/karya/[slug-invalid]`, path tidak ada | 404; dokumen error |
| `/sitemap.xml`, `/robots.txt` | 200, tipe konten benar |
| Aset hilang | 404, bukan HTML beranda 200 |

Uji direct access, refresh, client navigation, browser back/forward, tanpa JS untuk konten utama, HTTP status, URL canonical, link internal, file navigasi/data, aset dan hash section. Jangan pasang wildcard SPA fallback 200. Output dan konfigurasi belum diverifikasi. Lihat [Routing System v2.3](panduan_routing_system.md).

## Cache dan security headers

HTML, sitemap, robots dan gambar tanpa versi: revalidation. File fingerprinted JS/CSS/aset: cache jangka panjang immutable; font berversi dapat di-cache panjang. Jangan membuat URL yang isinya bisa berubah immutable. `_headers` disalin ke root artefak statis dengan konfigurasi sesuai environment. Contoh:

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY

/assets/*
  Cache-Control: public, max-age=31556952, immutable
```

Contoh `/assets/*` hanya berlaku apabila semua file pada path itu fingerprinted; periksa manifest. Jangan menggandakan directive Cache-Control yang bertentangan; bila memakai aturan umum dan khusus, lepaskan nilai lama sebelum menambah nilai baru. Uji header aktual, HSTS setelah HTTPS stabil, dan CSP secara bertahap agar tidak memblokir React hydration, JSON-LD, Formspree, CAPTCHA dan kebutuhan valid lain. CSP final belum ditetapkan. Periksa cache lama/versi campuran pada deployment dan rollback: HTML dari versi lama dapat merujuk hash yang tidak tersedia; simpan artefak rilis dan rencanakan retensi aset lama atau strategi pemulihan yang teruji, bukan menganggap CDN menyelesaikan version skew otomatis. [SEO & Performance v2.8](panduan_seo_performance.md) tetap normatif.

## Konfigurasi dan kredensial

| Variabel | Kategori |
| --- | --- |
| VITE_SITE_URL | URL publik sesuai environment |
| VITE_FORMSPREE_FORM_ID | Identifier publik, form uji/produksi berbeda |
| CLOUDFLARE_ACCOUNT_ID | Konfigurasi CI |
| CLOUDFLARE_API_TOKEN | Rahasia CI, hak minimum deployment |

`.env.example` hanya menyimpan nama variabel tanpa nilai rahasia. Jangan menaruh token deployment dalam VITE_ atau repository. Batasi permissions job dan environment, lindungi secret pada PR, gunakan action/dependency yang ditinjau. Domain restriction Formspree mengikuti origin aktual dan harus diuji.

## Versioning dan recovery

Versi dokumentasi v3.0 bukan versi website. Rilis website awal v1.0.0, bug fix v1.0.1, minor v1.1.0, major v2.0.0. Catat Git tag, commit SHA, changelog, hasil QA, konfigurasi publik (tanpa secret), artefak/build checksum, deployment ID dan tanggal. Simpan artefak last-known-good secara aman.

Rollback: hentikan release bermasalah, identifikasi versi stabil, gunakan Wrangler rollback atau dashboard jika versi masih tersedia, uji smoke setelah rollback dan dokumentasikan insiden. Jika versi tidak tersedia, deploy kembali artefak stabil yang telah diverifikasi. Perubahan DNS, provider kontak dan konfigurasi eksternal harus ditinjau terpisah; tidak otomatis kembali bersama versi Worker. Buat hotfix dan jalankan gate sebelum release ulang. Versi campuran dapat terjadi saat propagasi atau tab lama masih terbuka. Jangan menjanjikan pemulihan seketika.

Monitoring V1: HTTPS/availability, status CI/deployment, HTTP route dan 404, Search Console, PSI/Lighthouse, Formspree dashboard + inbox, dependensi dan secret. Analytics/monitoring berbayar bukan syarat awal. Tidak ada monitoring aktif saat ini.

## Checklist kesiapan deployment (template)

Persetujuan pemilik 10/10 berarti menerima kriteria di bawah. Status seluruh pemeriksaan aktual: belum dijalankan. Catat tanggal, environment, commit, hasil dan bukti pada saat QA/release.

- [ ] Seluruh quality gates v2.9 terpenuhi.
- [ ] Production build dan commit terverifikasi.
- [ ] Domain, DNS dan HTTPS dikonfigurasi.
- [ ] Canonical, sitemap dan robots.txt benar.
- [ ] Preview tidak ditargetkan untuk indexing.
- [ ] HTTP 404 dan direct URL teruji.
- [ ] Formspree production dan email terverifikasi.
- [ ] Caching dan security headers diperiksa.
- [ ] Tidak ada fixture, data privat atau secret.
- [ ] Rollback dan smoke test disiapkan.

## DEP-01–DEP-14

| ID | Aturan |
| --- | --- |
| DEP-01 | Menggunakan Static-first & Quality-gated Deployment. |
| DEP-02 | Cloudflare Workers Static Assets menjadi hosting awal. |
| DEP-03 | Menggunakan GitHub Actions sebagai CI/CD. |
| DEP-04 | Memisahkan development, preview dan production. |
| DEP-05 | Memenuhi quality gates sebelum publikasi. |
| DEP-06 | Menggunakan HTTPS dan canonical domain. |
| DEP-07 | Menangani HTTP 404 secara benar. |
| DEP-08 | Mencegah indexing preview. |
| DEP-09 | Melindungi deployment credentials. |
| DEP-10 | Menggunakan caching yang sesuai. |
| DEP-11 | Menerapkan versioning dan changelog. |
| DEP-12 | Menyiapkan prosedur rollback. |
| DEP-13 | Melakukan smoke test setelah deployment. |
| DEP-14 | Mematuhi Design Freeze v2.0. |

## Rujukan dan pekerjaan terbuka

[Technology Stack v2.1](panduan_technology_stack.md), [Project Architecture v2.2](panduan_project_architecture.md), [Contact Integration v2.7](panduan_contact_integration.md), [SEO & Performance v2.8](panduan_seo_performance.md), [Testing Strategy v2.9](panduan_testing_strategy.md), [Design Freeze v2.0](panduan_design_finalization.md).

Referensi implementasi: [Cloudflare Static Assets](https://developers.cloudflare.com/workers/static-assets/), [SSG dan 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/), [Headers](https://developers.cloudflare.com/workers/static-assets/headers/), [Rollbacks](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/), [Version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/), [GitHub environments](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments).

Klarifikasi operasional mengenai pembatasan ref deployment, versi aset lama, noindex origin alternatif, cache, artefak release, dan pengujian status HTTP ditambahkan untuk mendukung strategi yang disetujui; bukan bukti implementasi atau perubahan scope. Akun, domain, konfigurasi CI/CD, credential, asset final, data asli, build dan QA belum tersedia pada baseline. [Development Roadmap v3.1](panduan_development_roadmap.md) disetujui (11/11 tahap perencanaan teknis); lingkup aktif kini berakhir di Tahap 7B. Deployment produksi berada di luar lingkup tersebut dan memerlukan arahan serta persetujuan baru pemilik.
