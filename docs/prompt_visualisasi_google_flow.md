# Panduan Visualisasi — Neo-Japanese Midnight Bento (baseline v2.0)

Dokumen ini menjadi acuan mockup website portofolio **Frontend Developer**. Semua teks antarmuka menggunakan bahasa Indonesia. Mockup adalah referensi visual; screenshot rekaan tidak boleh dipublikasikan sebagai karya asli.

## Ringkasan praktis

Gunakan brief untuk membuat referensi visual Midnight Blue dan Silent Midnight. Ikuti sistem warna, tipografi, dan layout resmi. Periksa status persetujuan tiap brief sebelum digunakan.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Arahan bersama

Ikuti [Color System & Accessibility v1.4](panduan_color_system.md) yang telah disetujui. Gunakan Midnight Blue Gradient (#02060E ke #0356C5), kartu navy #081322, elevated surface #10233D, teks utama #F1F5F9, sekunder #94A3B8, muted #8294AC pada surface gelap, link #93C5FD. CTA #0356C5 dengan teks putih #FFFFFF, hover #2563EB, active #0848A8, focus ring #BFDBFE, border fungsional #52749A. Pertahankan proporsi estetika 60:30:10, permukaan gelap solid dan gradien hanya pada area terpilih. Tempatkan teks dan CTA di zona gelap yang terbaca, jangan menumpuk teks sekunder pada ujung gradien terang. Warna merah, kuning, hijau hanya untuk status dengan label/ikon; palet ungu atau cyan tambahan bukan default. Ikuti [Typography System v1.5](panduan_typography_system.md): Cinematic Brush dengan Knewave untuk aksen artistik besar, Plus Jakarta Sans untuk heading informatif, Inter untuk isi dan antarmuka, serta Yuji Boku opsional untuk kaligrafi Jepang. Jangan menjadikan brush satu-satunya penyampai informasi. Jangan meniru tulisan atau karakter franchise; hasil render font pada mockup hanyalah acuan. Utamakan ruang lega, hierarki jelas, sudut membulat, serta atmosfer malam yang tenang, sinematik, dan profesional untuk recruiter.

Kembangkan fondasi Cozy Bento & Dark Showcase dengan estetika Jepang-modern, inspirasi anime/otaku yang subtil, dan abstraksi organik terkontrol. Ikuti aturan V-01–V-14 pada spesifikasi sistem. Eksplorasi motif seperti gelombang seigaiha, tekstur washi, sapuan tinta, bulan abstrak, garis mengalir, atau grain halus secara selektif, bukan semuanya sekaligus. Gunakan komposisi editorial dengan ruang negatif yang cukup dan asimetri yang tidak mengganggu urutan baca. Hindari fan-art franchise sebagai fokus, cahaya berlebihan, dekorasi yang menutupi konten, dan tulisan Jepang acak. Jika memakai tulisan Jepang dekoratif, periksa maknanya; semua label dan informasi penting tetap dalam bahasa Indonesia.

Ikuti keputusan Art Direction v1.3: Hybrid (Midnight Anime Cinematic, Abstract Digital Fluid, Japanese Manga Editorial), Anonymous Character, dan intensitas otaku Subtle. Gunakan suasana sinematik dan bentuk abstrak sebagai fokus dekorasi; manga hanya memengaruhi detail komposisi. Siluet anonim tidak menggantikan foto asli dan tidak menyerupai karakter franchise tertentu. Lihat [Art Direction Guidelines](panduan_art_direction.md).

Ikuti [Layout & Composition v1.6](panduan_layout_composition.md): Hybrid Cinematic Bento, grid 12/8/4 kolom (desktop ≥1024px, tablet 768–1023px, mobile <768px), max-width konten 1280px, padding halaman 48/32/20px, gap 24/20/16px, jarak section 96/72/56px. Hero 7:5, karya unggulan 8:4, Tentang dan Kontak 7:5, Keahlian 4:4:4 pada desktop; tablet menyesuaikan ruang dan mobile menumpuk dengan konten dahulu. Gunakan radius 8px untuk thumbnail, 16–20px kartu proyek, 24–28px kontainer besar, kapsul untuk navigasi/tombol tertentu, dan sudut tegas untuk garis dekoratif. Tidak semua bagian berupa kartu.

Ikuti [Component Design System v1.7](panduan_component_design.md): Cinematic Minimalist Components. Tampilkan CTA utama biru dan secondary navy dengan border fungsional, ghost link, navigasi kapsul, focus ring 2px, kartu proyek radius 20px, skill 16px, editorial 24px, atmosferik 28px, thumbnail 8px. Kontrol mandiri target minimal 44×44px; input minimal 48px dan textarea 120px dengan label yang terlihat, radius 12px. Preview mengikuti pilihan manual dengan indikator aktif selain warna. Ikon outline sederhana; kartu informatif tidak disimulasikan sebagai tombol. Pada mockup state error/success, gunakan teks dan ikon yang jelas, dan label contoh jika bukan kondisi nyata. Ornamen tidak mengganggu area sentuh atau fokus.

Ikuti [Motion & Interaction v1.8](panduan_motion_interaction.md): Midnight Flow Motion, brush reveal dekoratif, cahaya lembut, CSS-first, preview manual, fokus langsung terlihat. Mockup statis menunjukkan keadaan akhir hero dengan nama, peran dan CTA tetap jelas; jangan menggambarkan animasi sebagai fitur yang sudah diuji. Pada mobile dan reduced motion, gunakan komposisi statis tanpa parallax.

Struktur layout, sistem komponen, dan aturan motion telah disetujui. Review pemilik atas arah visual v1.9 menghasilkan 7/7 aspek sesuai. Terapkan [panduan visual mockup](panduan_visual_mockup.md): Silent Midnight, expressive dry brush yang lebih tegas dan tidak dominan, dominasi latar hampir hitam dengan pencahayaan biru lokal, siluet anonim lebih kecil dan menyatu dengan background, serta negative space lebih luas. Pertahankan token, font fungsional, dan grid. Motif, ilustrasi, dan komposisi artistik rinci dalam prompt berikut tetap eksplorasi, bukan aset final.

## Hero desktop

```text
Buat mockup desktop website portofolio pribadi Farrel R P sebagai Frontend Developer dengan konsep Neo-Japanese Midnight Bento, pengembangan Cozy Bento & Dark Showcase. Navigasi membulat berisi Beranda, Tentang, Keahlian, Karya, Kontak. Hero menampilkan “Halo, saya Farrel R P”, judul peran “Frontend Developer”, deskripsi ringkas, dan tombol “Lihat Karya” serta “Hubungi Saya”. Susun hero asimetris 7:5 (teks dan CTA / ilustrasi). Di bawahnya ada showcase 8:4 dengan ilustrasi antarmuka netral berlabel “Pratinjau proyek — placeholder” dan daftar thumbnail kecil untuk mengganti preview. Latar midnight black dengan gradien Midnight Blue (#02060E ke #0356C5), kartu navy membulat 28px, aksen biru cahaya bulan, ruang antarelemen lega. Eksplorasi siluet anonim orisinal dengan wajah tidak terlihat, ditempatkan di sisi visual hero dengan pencahayaan malam biru yang lembut dan terlokalisasi, siluet berukuran terkendali dan tidak dominan, serta satu aksen abstrak utama seperti lingkaran bulan atau gelombang lembut. Tambahkan satu aksen tulisan expressive dry brush yang orisinal, bertekstur, tegas, lebih kecil dibandingkan komposisi awal dan tidak bersaing dengan judul profesional, misalnya kata dekoratif “Midnight” (contoh, belum menjadi slogan resmi), dengan Knewave sebagai acuan; boleh berlapis dengan ilustrasi selama nama Farrel R P, peran, deskripsi, dan CTA tetap jelas dan terpisah. Aksara Jepang opsional dalam gaya Yuji Boku dengan makna yang benar. Pertahankan ruang negatif untuk teks dan tombol. Gunakan komposisi bento sedikit asimetris dan nuansa Jepang-modern yang subtil. Ornamen tidak menutupi headline, tombol, atau preview karya. Jangan menampilkan nama proyek contoh, metrik, pengalaman, atau status ketersediaan yang belum dikonfirmasi.
```

## Tentang, keahlian, dan perjalanan

```text
Buat bagian tengah website portofolio Frontend Developer dalam bahasa Indonesia. Bagian Tentang Saya menggunakan dua kolom 7:5: narasi singkat dan area foto/avatar berlabel placeholder. Bagian Keahlian memakai grid 4:4:4 dengan tiga kartu kategori Dasar Web, Komponen & Interaksi, dan Alat Pengembangan; konten kemampuan belum diisi dan ditandai sebagai placeholder. Sediakan rancangan timeline perjalanan belajar dengan label data menyusul, tanpa tahun atau pengalaman rekaan. Pertahankan latar midnight black #02060E, kartu navy #081322, sudut lembut, dan aksen biru yang halus. Area foto/avatar tetap menunggu aset asli. Bila siluet anonim digunakan, perlakukan sebagai ilustrasi dekoratif, bukan foto pemilik. Eksplorasi tekstur washi samar atau motif geometris Jepang yang ringan pada area dekoratif; jangan mengurangi kontras teks atau fokus pada data asli.
```

## Daftar dan detail karya

```text
Buat galeri portofolio frontend hingga tiga kolom pada desktop, dua jika tablet cukup ruang, dan satu pada mobile. Kartu menampilkan ilustrasi netral berlabel placeholder, judul Proyek 01, Proyek 02, Proyek 03, keterangan konten akan ditambahkan, dan tombol Lihat Detail. Hindari logo klien atau klaim hasil rekaan. Buat juga rancangan halaman detail satu kolom utama dengan lebar baca terkontrol dan navigasi kembali dan ruang untuk tujuan proyek, kontribusi, fitur, teknologi, tantangan implementasi, solusi, hasil, serta screenshot. Demo dan repositori hanya muncul jika tautan asli tersedia. Gaya Neo-Japanese Midnight Bento dengan warna biru malam, aksen editorial atau garis abstrak ringan pada bingkai, serta tipografi yang mudah dibaca. Screenshot karya menjadi fokus utama, bukan dekorasi. Gunakan heading Plus Jakarta Sans dan teks Inter; jangan gunakan brush pada halaman detail karya. Jangan gunakan karakter sebagai elemen dominan galeri atau halaman studi kasus.
```

## Kontak dan mobile

```text
Buat bagian Mari Terhubung dengan formulir Nama, Email, Pesan dan tombol Kirim Pesan. Gunakan split layout 7:5 pada desktop. Di samping formulir terdapat area saluran kontak yang menunggu data asli tanpa alamat contoh yang terlihat seperti tujuan nyata. Buat versi mobile satu kolom dengan menu ringkas, informasi hero dan CTA sebelum ilustrasi, preview utama sebelum thumbnail, kartu karya lebar penuh, serta tombol yang nyaman disentuh. Footer minimal horizontal pada desktop dan ditumpuk bila ruang mobile sempit. Gunakan seluruh label dalam bahasa Indonesia. Pertahankan palet Midnight Blue, kontras, ruang lega, dan sudut membulat tanpa cahaya berlebihan. Letakkan aksen Jepang dan abstrak secara ringan di luar area input; pada mobile, kecilkan atau hilangkan teks brush dekoratif bila ruang tidak cukup, sederhanakan atau sembunyikan siluet dekoratif, lapisan abstrak, serta ornamen yang mengganggu isi, fokus keyboard, atau area sentuh.
```

## Visual Mockup — brief dan hasil review v1.9

Gunakan dua ukuran acuan: desktop 1440px dengan area konten maksimal 1280px, dan mobile 390px dengan padding 20px. Ukuran ini adalah frame review, bukan breakpoint tambahan. Prioritaskan hero dan karya unggulan sebagai studi tampilan pertama. Rancangan lanjutan mencakup seluruh beranda, detail karya, dan formulir pada state default, focus, error, loading, sukses, serta gagal yang ditandai sebagai contoh.

- Hero: identitas profesional pada sisi kiri desktop; siluet anonim orisinal, aksen brush dekoratif dan bentuk bulan/gelombang di sisi visual. Mobile: informasi dan dua CTA sebelum ilustrasi. Jangan menggunakan karakter franchise atau menyajikan siluet sebagai foto pemilik.
- Karya unggulan: preview netral berlabel placeholder, tiga slot pilihan manual dengan indikator aktif, preview menjadi fokus utama. Tidak ada screenshot atau klaim karya nyata yang belum diberikan.
- Isi: gunakan hanya draft yang terdapat pada panduan personal branding. Jangan mengarang riwayat, tingkat kemampuan, status ketersediaan, kontak, metrik, atau tautan demo.
- Estetika: midnight black dan navy dominan, cobalt blue sebagai aksen, teks putih lembut, bento asimetris dan negative space. Satu fokus artistik utama; hindari neon berlebihan dan kanji acak. Brush hanya dekorasi.
- Review: identitas terbaca cepat, CTA jelas, preview tidak tertutupi ornamen, urutan mobile logis, dan elemen antarmuka tampak konsisten. Gambar hasil visualisasi bukan bukti ukuran piksel, font, kontras, fungsi, animasi, atau aksesibilitas aktual. Review kriteria arah visual terakhir memperoleh 7/7 sesuai menurut pemilik. Design Finalization v2.0 telah disetujui sebagai spesifikasi; review frame seluruh halaman dan aset final masih perlu dilakukan. Lihat [matriks frame dan kebutuhan aset](panduan_design_finalization.md). Belum ada render Revision 02 baru pada pembaruan ini.

## Catatan implementasi

Adaptasikan referensi ke ukuran layar sebenarnya. Interaksi keyboard, validasi formulir, keterbacaan, dan pengurangan animasi mengikuti spesifikasi sistem. Jangan menggunakan gambar mockup sebagai pengganti elemen antarmuka yang harus interaktif.
