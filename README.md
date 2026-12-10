# Portofolio Farrel R P

Website portofolio Frontend Developer menggunakan React, Vite, dan Tailwind CSS. Dokumen desain dan konten tersedia di [docs](docs/README.md).

## Menjalankan secara lokal

Pastikan Node.js tersedia, lalu jalankan:

```bash
npm install
npm run dev
```

Pada PowerShell dengan pembatasan skrip, gunakan `npm.cmd install` dan `npm.cmd run dev`. Untuk build produksi jalankan `npm run build`; uji hasilnya dengan `npm run preview`. Server hosting perlu mengarahkan URL `/proyek/*` ke `index.html` untuk mendukung halaman detail saat dibuka langsung.

## Mengganti konten

Ubah profil, kategori keahlian, daftar proyek, dan tautan kontak di `src/data.js`. Kartu dan detail proyek saat ini adalah placeholder; sesuaikan komponen detail di `src/main.jsx` dengan data proyek asli sebelum dipublikasikan. Ganti ilustrasi placeholder dengan screenshot karya asli dan periksa teks alternatifnya.

## Formulir kontak

Formulir dinonaktifkan sampai layanan pengiriman dikonfigurasi. Buat file `.env.local` dari `.env.example` dan isi `VITE_CONTACT_ENDPOINT` dengan endpoint publik yang menerima POST JSON berisi `name`, `email`, dan `message`, serta mengembalikan status HTTP sukses jika pengiriman berhasil. Jangan menaruh kunci rahasia di variabel Vite karena nilainya terlihat di browser. Pastikan layanan mengizinkan origin situs (CORS), lalu uji pengiriman dan penerimaan pesan. Pesan sukses hanya tampil setelah respons berhasil.
