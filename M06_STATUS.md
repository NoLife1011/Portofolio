# Tahap 6 — Kontak dan SEO

Pemilik menunda pengisian Formspree hingga Tahap 7 selesai. Pengujian pengiriman nyata dan penerimaan inbox tetap terbuka selama pengerjaan tablet, HP, dan QA lokal.

## Verifikasi build SEO dengan domain uji

Build lokal dengan `VITE_SITE_URL=https://portfolio.example` lulus. Pemeriksaan HTML dan XML mengonfirmasi canonical, `og:url`, URL profil pada JSON-LD, dan entri beranda di sitemap memakai origin yang sama. `robots.txt` menunjuk sitemap tersebut. Sitemap saat ini hanya memuat beranda karena belum ada karya publik. Beranda tetap `noindex, nofollow`, dan halaman 404 tetap `noindex` tanpa canonical.

Domain uji diberikan melalui variabel proses sementara. Build normal kemudian dijalankan ulang dan diperiksa. Domain uji, canonical, `og:url`, sitemap, dan rujukan sitemap pada robots.txt tidak tersisa pada build tanpa domain, sementara `noindex` tetap aktif. Kedua build dan pemeriksaan artefak lulus. Verifikasi domain resmi, karya asli, aset sosial, dan Formspree masih terbuka.

Arahan lingkup terbaru, 17 Desember 2026: pekerjaan dibatasi sampai Tahap 7A/7B. Tahap publikasi dihapus dari roadmap aktif. Setelah QA akhir, berhenti untuk review dan menunggu arahan pemilik. Perubahan ini tidak menandakan Tahap 6 selesai atau mengubah hasil verifikasi sebelumnya.

Pemilik memilih persiapan lokal terlebih dahulu karena belum memiliki form ID. Konfigurasi provider dan pengiriman nyata ditunda. Petunjuk meninjau formulir tanpa akun serta perintah tes mock tersedia di README. Tidak ada form ID contoh yang diaktifkan dan tidak ada perubahan tahap pengembangan.

## Perbaikan runner E2E — 17 Desember 2026

Kendala penutupan runner sudah terselesaikan pada lingkungan Windows lokal ini. `npm run test:e2e` membangun ulang artefak lalu menghasilkan **15 passed (40.4s), exit 0**, tanpa Ctrl+C dan tanpa konfigurasi sementara. `test-results/.last-run.json` berisi `status: passed` dan `failedTests: []`. Pemeriksaan koneksi setelah runner selesai memastikan port 4173 dan 5173 sama-sama menolak koneksi (ECONNREFUSED), exit 0. Catatan runner tertahan di bawah merupakan riwayat sebelum perbaikan.

`playwright.config.ts` kini memakai global setup. `tests/global-setup.ts` menjalankan satu proses Node melalui IPC; `scripts/e2e-servers.mjs` memiliki instance preview dan Vite, lalu menutupnya lewat API saat teardown. `scripts/preview.mjs` mengekspor factory tanpa langsung membuka port ketika diimpor; perintah `npm run preview` tetap membuka preview seperti sebelumnya. Startup dan shutdown memiliki timeout serta kegagalan yang dilaporkan. Tidak ada perubahan pada runtime produksi atau dependensi.

Pemeriksaan kode `npm run check` selesai exit 0: lint, format, typecheck, 35 test dalam 12 file dan build statis. Smoke awal dua test SEO/kontak selesai exit 0 sebelum pengujian penuh. Percobaan mengimpor Vite langsung dalam global setup gagal `module is not linked`; host Node terpisah menghindari konflik loader tersebut. Dalam pemeriksaan konflik port 5173, host tes keluar 1 sesuai harapan, menutup preview miliknya pada 4173 dan mempertahankan listener 5173 milik penguji. Harness pemeriksaan tersebut selesai exit 0. Bukti ini khusus lingkungan lokal, bukan hasil CI atau hosting.

File terkait: playwright.config.ts, tests/global-setup.ts, scripts/e2e-servers.mjs, scripts/preview.mjs, README.md dan laporan ini. Pendekatan memakai [global setup/teardown resmi Playwright](https://playwright.dev/docs/test-global-setup-teardown). Tidak ada pengiriman Formspree nyata, perubahan desain atau perpindahan ke Tahap 7A. Tahap 6 tetap terbuka untuk konfigurasi provider, konten/aset final dan audit yang belum tersedia.

## Pengukuran transfer awal desktop lokal

Preview lokal sekarang mendukung negosiasi gzip, Vary dan Content-Length untuk respons GET/HEAD. Status 200 dan 404 tetap dipertahankan. Pengujian HTTP setelah build selesai mengonfirmasi isi GET gzip sama dengan tanpa kompresi, HEAD tanpa body dengan panjang yang sesuai, serta status 404 untuk URL yang tidak ada (exit 0). Percobaan saat build sedang mengganti artefak sempat menghasilkan 500; pemeriksaan diulang setelah build selesai.

Test baru tests/e2e/performance.spec.ts mengukur Resource Timing encodedBodySize dari navigasi dan resource awal, tanpa menghitung header. Chromium 160.0.8195.19, viewport 1440 × 1000, DPR 1, loopback tanpa throttling, cache dinonaktifkan melalui CDP. Fase berakhir setelah networkidle 500 ms, tanpa scroll/interaksi. Identitas build dicatat dengan SHA-256 index.html dan daftar URL resource ber-hash.

| Kategori    | Transfer body terkompresi |       Batas |
| ----------- | ------------------------: | ----------: |
| JavaScript  |               122958 byte | 180000 byte |
| CSS         |                 5364 byte |  40000 byte |
| HTML/data   |                 2899 byte |  50000 byte |
| Gambar/font |                    0 byte | 600000 byte |
| Lainnya     |                    0 byte |  30000 byte |
| Total       |               131221 byte | 900000 byte |

Seluruh batas lulus untuk beranda build saat ini. Gambar/font asli, provider aktif dan studi kasus belum tersedia; hasil ini belum membuktikan budget website final, Lighthouse maupun field Web Vitals. Rincian 13 resource tersimpan di initial-transfer.json dalam folder hasil performance di test-results/ (artefak lokal, tidak masuk Git).

npm run check selesai exit 0: lint, format, typecheck, 35 test dalam 12 file dan build. Sebelum perubahan gzip, seluruh 14 assertion E2E standar menampilkan ok; runner kembali tertahan setelah test selesai dan dihentikan dengan Ctrl+C (exit 1). Test transfer baru selesai normal, 1 passed (4.5s), exit 0, memakai preview yang dikelola terpisah dan konfigurasi sementara tanpa webServer. Percobaan pertama test transfer gagal karena manifest internal build telah dihapus React Router; checksum diganti memakai index.html, lalu test lulus. Penutupan runner standar tetap belum terselesaikan. Konfigurasi sementara dibersihkan setelah verifikasi.

Perubahan sesi ini: scripts/preview.mjs, tests/e2e/performance.spec.ts, README.md dan laporan ini. Tidak ada perubahan desain, provider, hosting atau urutan milestone.

## Pembaruan setelah instalasi SDK oleh pemilik

Paket @formspree/react 3.0.0 sudah terpasang beserta lockfile. Adapter memakai useSubmit sesuai API versi terpasang. Konfigurasi kosong/invalid menampilkan formulir unavailable. Respons sukses, validasi field dan form nonaktif dinormalisasi ke status/pesan Indonesia. Field pengunjung dikirim bersama honeypot kosong, tanpa logging payload.

SDK 3.0.0 tidak meneruskan status HTTP pada tipe hasil. Respons rate-limit yang menjadi error umum diperlakukan sebagai status belum pasti, dengan input dipertahankan dan tanpa retry otomatis. Pembedaan khusus status 429 tetap memerlukan verifikasi provider atau perubahan adapter yang ditinjau. Pengujian lokal menggunakan fetch mock dan tidak mengirim pesan nyata.

Pemeriksaan akhir setelah adapter terhubung keluar 0, termasuk 35 test dalam 12 file, lint, format, typecheck dan build statis. Test mencakup respons sukses, validasi server, form nonaktif, respons 429, kegagalan koneksi, serta rendering SDK tanpa DOM atau jaringan saat prerender. Seluruh respons jaringan memakai mock. Estimasi gzip seluruh build terbaru adalah JavaScript 130967 byte, CSS 10728 byte, HTML/data 4126 byte, gambar/font 0 byte dan lainnya 85 byte (total 145906 byte). Ini bukan pengukuran transfer awal. Catatan kegagalan instalasi di bawah merupakan riwayat sebelumnya.

Pengujian browser sempat gagal karena impor SDK turut memuat Stripe dan menahan page load. ContactSection sekarang memuat adapter secara lazy hanya bila form ID tersedia. Alias Vite memakai entry resmi @stripe/stripe-js/pure agar dependensi pembayaran opsional tidak otomatis memuat script Stripe. Tidak ada fitur pembayaran yang ditambahkan.

Verifikasi ulang dua test Chromium untuk metadata dan kontak tanpa konfigurasi menghasilkan 2 passed (4.7s), exit 0, menggunakan konfigurasi sementara tanpa pengelolaan webServer dan server lokal yang sudah berjalan. Test kontak juga memeriksa nol request Stripe dan Formspree. Percobaan ulang dengan konfigurasi standar keluar 1 karena port 4173 masih dipakai proses sebelumnya. Hasil ini belum membuktikan penutupan normal runner dengan konfigurasi webServer standar; hambatan tersebut tetap terbuka.

Pemilik mengizinkan tahap ini pada 16 Desember 2026 dan menunda pengisian karya asli. Fokus tetap desktop. Data serta verifikasi karya asli dari Tahap 5 tetap terbuka.

## Implementasi lokal

- Formulir dipisahkan menjadi UI, tipe payload, validasi, penanganan timeout dan konten pesan Indonesia.
- Validasi mengikuti batas nama 2–100, email maksimal 254 dengan format, dan pesan 10–3000 karakter, setelah trim.
- Formulir mendukung error field/fokus, penguncian kirim ganda, status asinkron, reset hanya setelah konfirmasi, pemeliharaan input ketika error dan honeypot. Timeout/jaringan diperlakukan sebagai status belum pasti tanpa retry otomatis.
- State sukses dan error diuji memakai mock di tests. Adapter SDK sudah terhubung. Formulir aplikasi tetap unavailable selama form ID belum dikonfigurasi.
- Metadata title/description/Open Graph dan structured data profil diterapkan dari identitas terkonfirmasi. Canonical dan sitemap memakai domain resmi bila tersedia. Domain kosong tidak diganti dengan domain contoh.
- Generator sitemap memakai publishedProjects yang sama dengan routing. Robots preview mengizinkan crawler membaca meta noindex, dan indexing website masih dinonaktifkan.
- Estimasi gzip seluruh build tersedia lewat npm run measure:build. Angka ini terpisah dari transfer awal, resource pihak ketiga, Lighthouse dan field Web Vitals.

## Verifikasi dan hambatan

Pemeriksaan akhir npm run check keluar 0, termasuk 29 test dalam 10 file, lint, format, typecheck, build statis serta generator SEO tanpa domain. Enam test Chromium desktop menampilkan status ok. Test browser memeriksa metadata/JSON-LD pada HTML awal, noindex, akses tanpa JavaScript, axe, preview/CTA dan pengecualian placeholder, serta formulir tanpa konfigurasi yang tidak mengirim request atau mengklaim sukses.

npm run measure:build keluar 0. Estimasi gzip seluruh artefak menghasilkan JavaScript 123310 byte, CSS 5364 byte, HTML/data 4105 byte, gambar/font 0 byte, dan lainnya 85 byte. Ini estimasi kompresi seluruh build tanpa SDK, aset final atau resource pihak ketiga, bukan bukti kelulusan budget transfer awal maupun Lighthouse.

Runner browser kembali tertahan saat penutupan server setelah keenam test selesai. Proses dihentikan dengan Ctrl+C dan keluar 1. Kelulusan assertion dicatat terpisah dari penyelesaian normal perintah E2E. Format check terakhir pada saat itu keluar 0. SDK Formspree belum terpasang pada pemeriksaan sebelum instalasi oleh pemilik tersebut.

Pada percobaan awal, npm install @formspree/react gagal EACCES ke registry.npmjs.org. Kendala instalasi kemudian diselesaikan pemilik. Tidak ada pengiriman pesan nyata. Hasil adapter dan pengujian mock terbaru dicatat pada bagian pembaruan di atas.

## Pekerjaan terbuka

Form ID uji, penerima asli, konfigurasi Workflow, proteksi spam/domain, kebijakan privasi/retensi, uji submission dan inbox memerlukan konfigurasi pemilik. Domain resmi, favicon/gambar berbagi berizin, karya asli dan font juga belum tersedia. Metadata preview memakai kartu ringkas sampai gambar berbagi siap. Pengukuran transfer beranda lokal sudah tersedia di atas; audit jaringan dengan konten final/provider aktif/hosting serta Lighthouse tetap terbuka. Tahap 6 belum dinyatakan selesai.

Referensi integrasi yang diperiksa adalah https://help.formspree.io/articles/working-with-react/the-formspree-react-library/ .
