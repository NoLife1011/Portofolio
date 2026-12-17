# Tahap 3 — Kerangka Navigasi

Pemilik mengizinkan lanjut ke Tahap 4 setelah laporan ini dan pembaruan roadmap desktop-first. Verifikasi penutupan runner dan hosting tetap mengikuti catatan di bawah.

Pemilik meminta fokus desktop pada 15 Desember 2026. Review tahap ini memprioritaskan desktop. Penyempurnaan dan review akhir menu serta layout tablet/mobile dijadwalkan pada Tahap 7A sesuai pembaruan roadmap. Hasil pengujian mobile yang sudah tercatat di bawah adalah bukti pemeriksaan sebelumnya.

Pemilik mengizinkan tahap ini dimulai setelah laporan Tahap 2. Font asli dan verifikasi penutupan runner E2E Tahap 2 masih terbuka. Baseline perencanaan v3.1 dan Design Freeze v2.0 menjadi acuan.

## Implementasi

- Root layout memakai navbar mengambang, skip link, footer, dan pemulihan scroll React Router.
- Menu mobile mendukung tombol bernama, aria-expanded, pemilihan tautan, Escape, dan fokus kembali ke pemicu.
- Anchor memiliki target yang dapat difokuskan dan scroll margin untuk navbar. Navigasi aktif memiliki underline dan aria-current.
- Tautan mengikuti bagian yang tersedia. Contoh anchor karya hanya ada pada development, sementara build statis menyembunyikannya sampai data publik tersedia.
- Route studi kasus /karya/:slug dan catch-all tersedia. Karena belum ada karya publik, slug apa pun menampilkan halaman tidak ditemukan. Implementasi konten asli berada pada Tahap 5.
- Build menghasilkan dokumen mandiri build/client/404.html dengan tautan kembali dan stylesheet absolut. Preview lokal memakai scripts/preview.mjs untuk menyajikan file statis dan HTTP 404. Hosting produksi tetap mengikuti strategi Cloudflare dan belum dikonfigurasi.
- Error boundary menampilkan pesan Indonesia yang aman dan tautan kembali.

## Verifikasi

- Pemeriksaan kode, lima test Vitest, dan build berhasil pada pemeriksaan awal. Test notice lama gagal pada percobaan pertama, kemudian diperbarui mengikuti teks tahap aktif dan berhasil pada pengulangan.
- Sepuluh test Chromium menampilkan status ok. Pemeriksaan mencakup anchor development, refresh, Back/Forward, menu mobile, Escape dan fokus kembali, skip link, axe, grid/reflow, serta ketiadaan contoh development pada build statis.
- URL tidak tersedia, slug karya tidak tersedia, dan aset hilang mengembalikan HTTP 404 pada preview lokal. Dokumen error dapat digunakan tanpa JavaScript dan tautan kembali berfungsi.
- Screenshot mobile test-results/shell-mobile.png diperiksa langsung.
- Pemeriksaan akhir npm run check selesai dengan exit code 0, termasuk lima test Vitest dan pembuatan 404.html. Format check dan pemeriksaan sintaks kedua script Node juga selesai dengan exit code 0.
- Runner kembali tertahan setelah seluruh test selesai saat penutupan server. Proses dihentikan dengan Ctrl+C dan keluar 1. Kelulusan assertion dicatat terpisah dari status proses E2E.

## Batas verifikasi

Font final masih memakai fallback. Belum ada karya, kontak, atau klaim keahlian yang dibuat. Pengujian HTTP lokal belum membuktikan konfigurasi Cloudflare. Tahap 4 dan 5 menunggu review serta persetujuan pemilik.
