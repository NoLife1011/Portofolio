# Art Direction Guidelines v1.3

## Ringkasan praktis

Gunakan arah Neo-Japanese Midnight Bento dengan suasana Silent Midnight. Ilustrasi karakter anonim dan ornamen Jepang dibuat subtil agar profil dan karya mudah dibaca.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Keputusan pemilik pada tahap ini:

- Identitas warna: Midnight Blue Gradient (`#02060E` dan `#0356C5`), disetujui pada v1.2.
- Gaya artistik: **Hybrid** (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial).
- Identitas karakter: **Anonymous Character**.
- Intensitas otaku: **Subtle**.

Ketiga keputusan Art Direction terakhir disetujui pemilik. Nama tema, bobot inspirasi, motif, letak karakter, dan detail teknis di bawah adalah usulan kerja untuk eksplorasi; belum merupakan aset atau layout final. Aturan V-01 sampai V-14 pada spesifikasi sistem tetap berlaku. Target recruiter, bahasa Indonesia, struktur konten, dan teknologi tidak berubah.

## Creative direction

Nama tema kerja: **Beyond the Midnight**. Atmosfer malam yang tenang, kreatif, misterius, sinematik, dan modern. Artistik pada kesan pertama, profesional ketika dieksplorasi.

| Inspirasi | Bobot usulan | Fungsi |
| --- | --- | --- |
| Midnight Anime Cinematic | 50% | Pencahayaan, siluet, kedalaman atmosfer |
| Abstract Digital Fluid | 40% | Garis mengalir, bentuk organik, ekspresi teknologi |
| Japanese Manga Editorial | 10% | Asimetri, ritme panel, detail editorial ringan |

Bobot adalah panduan suasana, bukan pembagian area layar atau kuota aset.

## Anonymous Character

Nama kerja: The Silent Observer. Siluet anonim orisinal dengan wajah tidak terlihat jelas. Pilihan sudut pandang belakang, samping, atau bayangan dapat dieksplorasi. Jangan mengasumsikan gender, pakaian, atau ciri fisik pemilik. Karakter tidak memerlukan latar cerita, dialog, atau fitur interaktif baru. Jangan menggunakannya sebagai foto asli atau klaim identitas pemilik. Hindari kemiripan dengan karakter franchise tertentu. Gunakan aset orisinal atau berizin.

## Visual vocabulary (usulan)

- Motif utama: bulan atau lingkaran abstrak; bentuk alternatif masih dapat dieksplorasi.
- Motif pendukung: gelombang seigaiha samar, garis teknis, bentuk fluida organik, tekstur grain halus.
- Pencahayaan: aksen biru lembut, bayangan berlapis, ruang negatif yang luas.
- Tipografi: Cinematic Brush v1.5 disetujui. Knewave sebagai aksen organik, Plus Jakarta Sans untuk heading informatif, Inter untuk isi, Yuji Boku opsional untuk aksara Jepang dekoratif dengan makna yang diperiksa. Lihat [panduan tipografi](panduan_typography_system.md).
- Hindari kolase manga ramai, karakter franchise, neon berlebihan, dan dekorasi yang menutupi isi.

## Penerapan per bagian (usulan)

| Bagian | Intensitas dekorasi | Arahan |
| --- | --- | --- |
| Navbar | Rendah | Permukaan gelap sederhana, label jelas |
| Hero | Tinggi relatif terhadap bagian lain | Siluet anonim, atmosfer malam, satu fokus abstrak dominan dan aksen Cinematic Brush; teks informatif dan CTA di area tenang |
| Karya unggulan | Sedang | Bingkai editorial, preview asli sebagai fokus |
| Tentang | Rendah-sedang | Foto/avatar asli menyusul; siluet hanya dekorasi opsional |
| Keahlian | Rendah | Garis teknis halus, kategori mudah dipindai |
| Perjalanan | Rendah | Ritme panel editorial, hanya riwayat faktual |
| Daftar karya | Rendah | Screenshot asli dan judul mendominasi |
| Detail karya | Minimal | Dokumentasi teknis, screenshot, informasi kontribusi |
| Kontak | Rendah | Gradien ringan di luar area formulir |
| Footer | Rendah | Aksen gelombang atau garis sederhana |

Tata letak struktural mengikuti [Layout & Composition v1.6](panduan_layout_composition.md) yang telah disetujui: hero 7:5 pada desktop, teks di kiri dan ilustrasi di kanan; pada mobile teks dan tombol didahulukan. Ilustrasi dekoratif dapat disederhanakan atau disembunyikan jika mengganggu. Urutan fokus dan baca tetap logis. Detail aset dan penempatan ornamen masih berupa usulan.

## Aturan penerapan yang diusulkan

| ID | Aturan |
| --- | --- |
| AD-01 | Pertahankan Midnight Blue sebagai identitas warna. |
| AD-02 | Gabungkan tiga inspirasi Hybrid tanpa menjadikan antarmuka sebuah fanpage. |
| AD-03 | Gunakan karakter anonim sebagai ilustrasi dekoratif, bukan foto asli. |
| AD-04 | Intensitas otaku tetap subtil; batasi motif Jepang dan panel manga pada aksen. |
| AD-05 | Utamakan satu fokus visual pada satu area. |
| AD-06 | Ornamen abstrak tidak menutupi teks, kontrol, atau screenshot karya. |
| AD-07 | Pertahankan bahasa Indonesia; periksa arti tulisan Jepang dekoratif. |
| AD-08 | Gerakan bersifat opsional, lembut, dan tidak menghambat navigasi. Hormati prefers-reduced-motion; animasi berulang yang memerlukan kontrol jeda harus dapat dihentikan. |
| AD-09 | Dekorasi tidak mengganggu urutan fokus, area sentuh, kontras, dan responsivitas. |
| AD-10 | Gunakan aset orisinal atau berizin; mockup bukan bukti karya asli. |

## Motion dan aset

Gerakan mengikuti [Motion & Interaction v1.8](panduan_motion_interaction.md) yang disetujui: Midnight Flow Motion, CSS-first, ambient default maksimal 4 detik dan tidak berulang, parallax desktop opsional maksimal 12px, serta reduced motion. Parallax, partikel, dan bentuk bergerak tidak wajib; aset dan detail koreografi artistik masih perlu dieksplorasi. Pilih aset statis sebagai baseline. Dekorasi murni tidak perlu diumumkan pembaca layar; gambar informatif memiliki teks alternatif. Optimasi ukuran aset dan uji performa sebelum menambahkan efek. Tidak ada kewajiban menambahkan WebGL, pustaka animasi, atau fitur baru pada tahap ini.

## Pemeriksaan desain

- Identitas Hybrid, Anonymous Character, dan Subtle dapat dikenali tanpa mengaburkan nama, peran, karya, atau kontak.
- CTA dan teks tetap terbaca di atas semua latar.
- Siluet dan ornamen tidak mendominasi studi kasus.
- Versi mobile tetap nyaman tanpa overflow horizontal.
- Semua aset publik mempunyai sumber dan izin yang jelas.
- Placeholder tetap ditandai selama pengembangan dan diganti atau disembunyikan sebelum publikasi.

## Review visual v1.9

Pemilik menyatakan 7/7 aspek review visual sesuai. Arahan Silent Midnight memperjelas preferensi visual: expressive dry brush yang tidak bersaing dengan heading, deep midnight atmosphere, glow selektif, siluet anonim yang tidak dominan, dan negative space lebih luas. Gunakan [panduan visual mockup](panduan_visual_mockup.md) untuk detail dan batas persetujuan. Proporsi inspirasi, motif, ilustrasi final, dan nama tema tetap merupakan acuan kerja; tidak ada perubahan token atau render Revision 02 baru dalam pembaruan ini.

## Pembahasan berikutnya

Color System & Accessibility telah disetujui pada v1.4; gunakan [panduan warna](panduan_color_system.md) untuk seluruh ilustrasi dan komponen. Keputusan Art Direction v1.3 serta status usulan detail artistik tidak berubah. Typography System v1.5 telah disetujui: Cinematic Brush dengan brush dekoratif terbatas, heading bersih, isi terbaca dan aksara Jepang opsional. Layout & Composition v1.6 serta [Component Design System v1.7](panduan_component_design.md) telah disetujui; Motion & Interaction v1.8 juga telah disetujui; review arah Visual Mockup v1.9 telah mendapatkan 7/7 sesuai dari pemilik. Design Finalization v2.0 disetujui; detail aset dan motif opsional tetap belum final. Lihat [panduan finalisasi](panduan_design_finalization.md). Tahap berikutnya Technical Architecture & Development Planning. Belum ada implementasi website atau aset ilustrasi final.
