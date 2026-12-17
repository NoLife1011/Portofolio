# Tahap 2 — Fondasi Desain

Pemilik mengizinkan lanjut ke Tahap 3 setelah menerima laporan ini. Font asli dan penutupan runner E2E tetap menjadi verifikasi terbuka. Persetujuan melanjutkan tahap dicatat tanpa mengubah hasil pengujian atau menyatakan kedua pekerjaan tersebut selesai.

Tahap 1 disetujui pemilik pada 15 Desember 2026. Tahap 2 sedang dikerjakan dengan baseline perencanaan v3.1 dan Design Freeze v2.0. Progres milestone yang disetujui adalah 1/8.

## Implementasi

- Token warna, gradien, font, radius, spacing responsif, dan motion diterapkan di app/styles/tokens.css sesuai panduan sistem.
- Base CSS menyediakan fallback font, tipografi heading, dan fokus keyboard. Motion CSS menghormati reduced motion.
- Komponen UI tersedia di app/components/ui dengan varian bertipe untuk Button, ButtonLink, IconButton, Card, Tag, Alert, Input, dan Textarea.
- Komponen layout tersedia di app/components/layout untuk Container, Section, BentoGrid, dan SectionHeading.
- Galeri contoh tersedia pada beranda saat npm run dev. Galeri dihapus dari build statis melalui import.meta.env.DEV. Contoh tersebut tidak mengirim pesan dan tidak memuat klaim pengalaman atau karya.
- Playwright menjalankan preview statis dan dev server secara terpisah untuk memeriksa build dan galeri lokal.

## Verifikasi

- npm run check selesai dengan exit code 0. Lima test Vitest dalam tiga file lulus, bersama lint, format, typecheck, dan build statis.
- Pengujian browser awal menemukan atribut ARIA yang tidak valid pada contoh kartu dekoratif. Kartu tersebut diperbaiki menjadi aria-hidden.
- Pengujian awal grid 4/8/12 pada 320, 390, 768, 1024, dan 1440 px lulus. Reflow mobile, pembesaran root font 200%, dan reduced motion lulus.
- Screenshot desktop dan mobile tersimpan di test-results selama pengujian. Keduanya diperiksa langsung.
- Setelah perbaikan ARIA, kelima test Chromium menampilkan status ok. Termasuk keyboard dan focus-visible, deskripsi error, axe, grid, reduced motion, reflow serta ketiadaan galeri pada build statis.
- Runner kembali tertahan saat menutup kedua server setelah test selesai. Proses dihentikan dengan Ctrl+C, exit 1. Semua assertion browser lulus, tetapi perintah E2E secara keseluruhan belum keluar normal di lingkungan ini.
- Format check terakhir setelah perbaikan keluar 0. CSS hasil build berukuran 13,80 KB mentah, 3,94 KB gzip. Angka ini hanya CSS starter, bukan audit total transfer website final.

## Pekerjaan terbuka

Font asli Knewave, Plus Jakarta Sans, dan Inter beserta lisensinya belum tersedia secara lokal. Fallback digunakan tanpa unduhan eksternal. Review font final memerlukan aset tersebut dan pencatatan izin pada docs/asset_registry.md.

Tahap 2 menunggu hasil pengujian akhir dan review pemilik. Tahap 3 belum dimulai.
