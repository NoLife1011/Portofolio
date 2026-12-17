# Tahap 7A — Tablet dan HP

Pemilik meminta pengerjaan dilanjutkan dan menunda pengisian Formspree sampai Tahap 7 selesai. Pengujian kontak nyata dari Tahap 6 tetap terbuka. Karya asli dan aset final masih mengikuti catatan tahap sebelumnya.

Tampilan hero dan pratinjau di HP dibuat lebih ringkas. Menu di layar pendek kini dapat digulir agar tautan terakhir tetap bisa dipilih. Grid, breakpoint, dan urutan konten mengikuti Design Freeze v2.0.

## Hasil verifikasi lokal

- `npm run test:e2e` membangun ulang situs dan selesai dengan 17 tes Chromium lulus, exit 0.
- Beranda development tidak meluber horizontal pada lebar 320, 390, 767, 768, 1023, dan 1024 px. Screenshot 390 dan 768 px tersedia di `test-results/`. Pemeriksaan axe otomatis pada 390 px tidak menemukan pelanggaran.
- Pada viewport 320 × 280 px, tautan Kontak bisa dipilih dari menu dan fokus berpindah ke bagian Kontak. Tes Escape dan pengembalian fokus juga lulus.
- Review visual pemilik, perangkat fisik, dan tampilan dengan karya serta aset final masih terbuka. Tahap 7B mengikuti review Tahap 7A.
