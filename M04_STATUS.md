# Tahap 4 — Beranda Desktop

Pemilik mengizinkan lanjut ke Tahap 5 setelah menerima laporan ini. Konten asli, font dan penutupan runner tetap mengikuti catatan pekerjaan terbuka.

Tahap ini dimulai atas izin pemilik setelah laporan Tahap 3. Pengerjaan dan review mengutamakan desktop 1440px. Penyempurnaan tablet/mobile mengikuti Tahap 7A pada roadmap yang diperbarui.

## Implementasi

- Route beranda menyusun HomePage dengan HeroSection dan bagian development yang terpisah.
- Nama Farrel R P dan peran Frontend Developer berada di data profil lokal.
- Hero menggunakan komposisi 7:5, heading informatif, serta komposisi bulan/siluet/brush CSS orisinal. Dekorasi hanya mendukung atmosfer dan tidak menerima fokus.
- Pratinjau karya unggulan memakai komposisi 8:4 dan tiga pilihan manual dengan aria-pressed. Visual yang ditampilkan merupakan ilustrasi placeholder.
- Bagian tentang, kategori keahlian, perjalanan, tiga slot proyek dan kontak disusun sesuai urutan baseline. Bio diberi label draf. Karya, pengalaman, skill dan kontak belum diisi sebagai fakta.
- Tombol detail dan pengiriman pesan belum aktif karena data asli dan integrasi belum tersedia. Tahap 5 dan 6 menangani fitur terkait.
- Konten draf, placeholder, CTA menuju bagian yang belum punya data publik, serta galeri komponen dihapus dari build statis melalui guard development.
- Galeri komponen dasar tersedia dalam elemen details di bawah halaman development.

## Verifikasi

Pemeriksaan awal npm run check selesai dengan exit code 0. Lima test Vitest lulus, bersama lint, format, typecheck, dan build. Build ulang setelah penyesuaian jarak section juga berhasil dan menghasilkan 404.html. Format check terakhir keluar 0.

Sepuluh skenario Chromium desktop dipilih dengan mengecualikan pengujian mobile dan reflow lintas breakpoint sesuai urutan kerja terbaru. Percobaan pertama menemukan dua masalah pada cara test memilih tombol yang labelnya berubah dan mengaktifkan focus-visible setelah klik mouse. Test diperbaiki memakai nama tombol yang stabil dan perpindahan fokus Tab. Pengulangan empat test terkait menampilkan status ok, sehingga seluruh sepuluh skenario desktop yang dipilih telah teramati lulus.

Pengujian mencakup struktur semua section, CTA menuju karya, pilihan preview dengan keyboard, field kontak yang belum aktif, axe pada beranda development, navigasi/riwayat dan HTTP 404, serta penghapusan placeholder dari build statis. Screenshot test-results/homepage-desktop.png pada viewport 1440 × 1000 diperiksa langsung. Penyempurnaan visual dan pengujian tablet/mobile menunggu Tahap 7A.

Runner kembali tertahan saat penutupan server setelah test selesai. Proses dihentikan dengan Ctrl+C dan keluar 1. Kelulusan assertion browser dicatat terpisah dari penyelesaian normal perintah E2E.

## Pekerjaan terbuka

Font asli dan aset hero final masih membutuhkan review. Foto/avatar, bio final, keahlian, perjalanan, karya dan kontak asli menunggu pemilik. Komposisi CSS hero adalah dekorasi sementara yang dicatat pada asset_registry.md. Penyempurnaan tablet/mobile dijadwalkan pada Tahap 7A. Tahap 5 menunggu review pemilik.
