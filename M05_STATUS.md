# Tahap 5 — Galeri dan Studi Kasus

Pada 16 Desember 2026, pemilik meminta pengisian karya asli disisihkan dahulu dan mengizinkan melanjutkan Tahap 6. Verifikasi karya asli tetap terbuka.

Pemilik mengizinkan tahap ini dimulai setelah laporan Tahap 4. Fokus pengerjaan adalah desktop sesuai roadmap. Data karya asli belum diberikan, sehingga publishedProjects tetap kosong.

## Implementasi

- Tipe Project, ImageAsset dan ProjectCaseStudy mengikuti kontrak Data & Content Architecture v2.4.
- publishedProjects menjadi sumber galeri, karya unggulan, lookup slug, metadata halaman, CTA dan navigasi karya, serta daftar URL pre-render.
- Validasi data berjalan saat konfigurasi build dibaca. Pemeriksaan mencakup field teks, kategori, ID/slug unik, format slug, urutan, dimensi gambar, varian gambar, URL dan struktur studi kasus. File gambar lokal yang direferensikan harus ada di public/.
- Komponen ProjectCard, ProjectImage, ProjectThumbnail, ProjectShowcase dan ProjectDetail menggunakan token/komponen dasar. Preview dipilih manual dengan aria-pressed dan fokus tetap pada tombol pilihan.
- Detail menyajikan ringkasan, tujuan, peran, kontribusi, fitur, tantangan/solusi, hasil, pembelajaran opsional dan screenshot. Tautan demo/repositori hanya tampil saat datanya tersedia.
- Route /karya/:slug menggunakan data publik yang sama. Slug yang tidak tersedia menampilkan halaman tidak ditemukan. Build statis tetap menghasilkan 404.html.
- Data QA sintetis tersimpan di tests/fixtures/ dan hanya diimpor oleh test. Tidak ditambahkan ke konten publik atau rute produksi.

## Verifikasi

Pemeriksaan akhir npm run check selesai dengan exit code 0. Delapan belas test dalam tujuh file lulus, bersama lint, format, typecheck dan build statis. Pengujian mencakup penolakan data invalid, duplikasi slug/ID, tautan tidak aman, traversal path, dimensi/varian gambar, pengurutan tanpa mutasi, pemilihan thumbnail, isi studi kasus, resolusi route valid/invalid dan metadata. Konfigurasi pre-render diuji menggunakan data dan filesystem mock terisolasi, termasuk kegagalan bila screenshot lokal tidak tersedia.

Delapan test Chromium desktop menampilkan status ok untuk beranda, navigasi/riwayat, akses tanpa JavaScript, axe, penyembunyian placeholder, serta HTTP 404 untuk URL tidak tersedia. Runner kembali tertahan saat penutupan server setelah test selesai, kemudian dihentikan dengan Ctrl+C dan keluar 1. Status assertion dipisahkan dari penyelesaian proses E2E.

Pencarian identitas fixture QA pada build/client tidak menemukan kecocokan. Daftar karya asli tetap kosong, sehingga build aktual hanya mem-pre-render beranda dan fallback yang tersedia, serta menghasilkan 404.html. Belum ada hasil pre-render atau review browser untuk karya asli.

## Batas verifikasi dan kebutuhan pemilik

Validasi sintaks dan tipe tidak membuktikan keaslian karya, izin gambar, kebenaran klaim atau keterjangkauan tautan eksternal. Semua itu tetap diperiksa bersama pemilik. Gambar eksternal memerlukan verifikasi akses dan izin secara terpisah.

Komponen dan route valid diuji dengan fixture terisolasi. Pre-render dan tampilan browser untuk karya asli baru dapat diverifikasi setelah data, screenshot berizin, dan persetujuan publikasi tersedia. Minimal siapkan judul, kategori, tujuan, peran/kontribusi, teknologi, fitur, tantangan/solusi, hasil, thumbnail dengan ukuran/alt, screenshot dan tautan bila tersedia. Belum ada karya yang dinyatakan siap publikasi.

Font final dan penutupan runner E2E masih mengikuti pekerjaan terbuka sebelumnya. Penyempurnaan tablet/mobile berada di Tahap 7A. Tahap 6 menunggu review pemilik.
