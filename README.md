# Farrel R P — Portfolio

Tahap 7B — pengujian akhir lokal sedang berlangsung. **Khusus pengembangan.**

Lingkup aktif dibatasi sampai Tahap 7A (tablet/mobile) dan 7B (QA akhir), lalu berhenti untuk review pemilik. Tahap publikasi dihapus dari rencana aktif atas arahan pemilik pada 17 Desember 2026. Pekerjaan setelah Tahap 7 menunggu arahan baru.

Jalankan `npm run dev` untuk meninjau beranda pada ukuran desktop, tablet, atau HP. Konten bertanda draf dan placeholder hanya tersedia dalam development. Bagian tanpa data asli disembunyikan pada build statis. Galeri komponen dapat dibuka melalui Lihat komponen dasar di bawah halaman.

Pekerjaan yang masih terbuka mencakup karya dan aset asli, verifikasi domain resmi, Lighthouse, pengujian Firefox/WebKit, serta tinjauan perangkat dan aksesibilitas manual. Aktivasi Formspree dan pengiriman uji dijadwalkan setelah Tahap 7 sesuai arahan pemilik.

Verifikasi perubahan tema luar angkasa dan navigasi bagian lulus pemeriksaan `npm run check` dengan 37 tes unit dan build statis. Seluruh 19 tes Playwright Chromium lulus, termasuk gulir halus, riwayat, reduced motion, aksesibilitas otomatis, dan batas transfer awal. Pratinjau lokal diperiksa pada lebar 1440, 768, dan 390 piksel.

Konfigurasi domain resmi memakai VITE_SITE_URL pada .env.local. Jika domain belum diisi, build menghilangkan canonical dan belum membuat sitemap. Metadata dasar dan JSON-LD profil tetap tersedia. Indexing masih dinonaktifkan melalui site.indexable sampai release disetujui. Jalankan npm run measure:build untuk estimasi ukuran gzip seluruh artefak, yang terpisah dari pengukuran transfer awal dan Lighthouse.

Formspree SDK 3.0.0 sudah terpasang dan adapter terhubung. Isi identifier publik VITE_FORMSPREE_FORM_ID di .env.local setelah form uji tersedia, lalu restart dev server. Konfigurasi kosong membuat formulir unavailable. Pengiriman nyata, penerima email, Workflow, spam protection, privasi/retensi dan inbox diverifikasi setelah konfigurasi pemilik tersedia. Jangan masukkan token administratif atau password email ke frontend.

## Kontak lokal tanpa akun Formspree

Form ID belum diperlukan untuk meninjau tampilan. Biarkan `VITE_FORMSPREE_FORM_ID` kosong; `.env.local` tidak perlu dibuat untuk mode ini. Jalankan `npm run dev`, lalu buka bagian Kontak pada beranda development. Formulir menampilkan pemberitahuan layanan belum tersedia dan tombol kirim nonaktif.

Untuk menguji validasi, status pengiriman, sukses dan kegagalan secara lokal:

```powershell
npm test -- tests/unit/contact.test.ts tests/components/ContactForm.test.tsx tests/components/Formspree.test.tsx tests/unit/formspree-ssr.test.ts
```

Tes memakai mock, tanpa mengirim email nyata. Pada build statis, bagian kontak disembunyikan selama form ID dan seluruh tautan kontak masih kosong. Aktivasi provider serta pemeriksaan inbox dikerjakan nanti setelah form uji tersedia.

Karya yang sudah diizinkan untuk publikasi dimasukkan ke `app/content/projects.ts` mengikuti tipe `app/types/project.ts`. Daftar ini menggerakkan galeri, karya unggulan, studi kasus, metadata dan URL pre-render. Konfigurasi build memvalidasi data dan keberadaan aset lokal di public/. Daftar masih kosong sampai karya asli tersedia. Fixture pengujian hanya berada di tests/fixtures/.
Dokumentasi resmi: [docs/README.md](docs/README.md),
[Development Roadmap v3.1](docs/panduan_development_roadmap.md).

## Prasyarat

- Node.js 24 LTS dan npm (periksa `node -v`, `npm -v`).
- Git; Windows PowerShell atau terminal lain.
- Akses registry npm dan unduhan browser Playwright.

## Instalasi pertama

Ekstrak ZIP, buka terminal pada folder `portfolio-m01` (berisi `package.json`).

```powershell
node -v
npm -v
git --version
npm install
npm ls react react-dom react-router @react-router/dev @react-router/node vite tailwindcss vitest
npm run format
npm run check
```

`npm install` membuat `package-lock.json`. Range versi paket merupakan pilihan
awal, **belum diuji**. Pastikan paket React Router berada pada v7 dan versi
paket router/node/dev selaras, React dan React DOM selaras, Vitest dan
coverage-v8 selaras; jangan gunakan `--force` atau `--legacy-peer-deps` untuk
menutupi masalah kompatibilitas. Periksa hasil instalasi serta advisory,
perbaiki konflik, dan simpan lockfile setelah verifikasi. Setelah lockfile
tersedia, gunakan `npm ci` untuk instalasi berikutnya.

## Development dan production build lokal

```powershell
npm run dev
```

Buka URL localhost yang ditampilkan terminal. Hentikan dengan Ctrl+C. Halaman
menampilkan kerangka navigasi dan galeri komponen development. Selanjutnya:

```powershell
npm run build
npm run preview
```

Buka `http://127.0.0.1:4173/`. Periksa `build/client/index.html` dan utility
Tailwind. Hentikan preview sebelum menjalankan test browser berikut.

```powershell
npx playwright install chromium
npm run test:e2e
```

`npm run check` mencakup lint, format check, typecheck (termasuk route typegen),
Vitest dan build. `test:e2e` membangun ulang dan menyalakan server statis serta development lokal melalui global setup. Host pengujian berjalan pada proses Node tersendiri; teardown menutup server lewat API Vite/Node dan menunggu proses selesai. Server yang sudah memakai port 4173 atau 5173 harus dihentikan oleh pemilik terlebih dahulu; runner tidak mengambil alih server tersebut.
Tes browser juga mengukur transfer awal beranda desktop 1440px dengan cache nonaktif dan gzip pada preview lokal. Rincian resource serta batas per kategori disimpan sebagai `initial-transfer.json` di folder hasil test performance dalam `test-results/`. Pengukuran ini berlaku untuk konten build saat diuji; aset final, provider aktif, studi kasus dan kompresi hosting perlu diperiksa kembali.
`npm run test:coverage` mengukur logika konten, SEO, validasi dan integrasi kontak. Ambang gabungan untuk statements, branches, functions dan lines masing-masing 80%. Laporan HTML tersedia di `coverage/index.html`.

## Git lokal

ZIP tidak menyertakan direktori `.git`. Setelah verifikasi lokal berhasil:

```powershell
git init -b main
git switch -c chore/project-initialization
git add .
git status
git commit -m "chore: initialize portfolio project"
```

Pastikan tidak ada file privat, `.env`, atau `node_modules` yang ikut commit.
Pemilik mengatur identity Git dan remote GitHub yang diinginkan. Tidak ada
remote atau deployment otomatis pada starter ini. Jangan langsung publish.

## Lingkup saat ini

Beranda statis, fondasi komponen, navbar/footer, menu mobile, anchor, route studi kasus dan halaman tidak ditemukan tersedia. Build menghasilkan 404.html, dan preview lokal menyajikannya dengan HTTP 404 untuk URL yang tidak ada. Konten karya asli dan integrasi Formspree mengikuti tahap berikutnya. Font asli masih perlu dilengkapi. Noindex/robots aktif selama pengembangan. Gunakan starter ini untuk pemeriksaan lokal.
