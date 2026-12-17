# Panduan Layout & Composition System v1.6

## Ringkasan praktis

Gunakan grid 12 kolom pada desktop, 8 pada tablet, dan 4 pada mobile. Breakpoint utama 768 dan 1024 px, dengan lebar konten maksimal 1280 px. Susun informasi mobile sesuai prioritas.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui oleh pemilik. Arah layout: **Hybrid Cinematic Bento**, menggabungkan komposisi sinematik dan editorial pada bagian artistik dengan struktur modular Bento untuk konten profesional. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid / Anonymous Character / Subtle, Color System v1.4 dan Cinematic Brush Typography v1.5 tetap berlaku. React + Tailwind CSS, bahasa Indonesia, audiens recruiter, dan ruang lingkup konten tidak berubah. Wireframe sebelumnya adalah studi komposisi, bukan desain final atau aset yang wajib dibuat.

## Prinsip komposisi

- Asymmetric grid: variasikan span dan ukuran panel sesuai prioritas isi, bukan sekadar dekorasi.
- Layered composition: ilustrasi, cahaya, bentuk abstrak dan tipografi brush boleh berlapis selama informasi dan kontrol tetap terbaca serta dapat dioperasikan.
- Negative space: ruang kosong memisahkan informasi dan memberi fokus pada karya.
- Visual rhythm: variasikan skala dan jenis komposisi sepanjang halaman. Tidak semua section harus berupa bento card.
- Hero paling ekspresif; bagian karya dan studi kasus lebih tenang dan informatif.

## Grid responsif

| Parameter | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Breakpoint (lebar viewport) | ≥1024px | 768–1023px | <768px |
| Grid | 12 kolom | 8 kolom | 4 kolom |
| Grid gap | 24px | 20px | 16px |
| Page padding (per sisi) | 48px | 32px | 20px |
| Section spacing | 96px | 72px | 56px |
| Card padding | 24px | 20px | 16px |

Acuan lebar konten desktop maksimal 1280px. Untuk menghindari ambiguitas implementasi, perlakukan 1280px sebagai batas area grid konten di dalam padding luar halaman; konten menyesuaikan ruang tersedia dan berada di tengah. Background artistik dapat memenuhi viewport. Definisi batas area konten ini merupakan normalisasi teknis awal, bukan perubahan arah visual. Gunakan grid fleksibel; kolom tidak boleh membuat isi meluber. Tablet dapat memakai dua kolom jika cukup ruang, dan mobile menumpuk konten. Ukuran acuan bukan alasan mengunci tinggi atau lebar konten saat teks diperbesar.

## Spacing system

Skala berbasis 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Nilai 20, 28, 56, dan 72px serta nilai responsif yang ditetapkan di atas juga sah sebagai kelipatan 4px. Gunakan jarak kecil untuk elemen terkait dalam kartu, jarak lebih besar untuk pemisahan section. Ukuran fisik mengikuti preferensi teks dan ruang tersedia bila diperlukan.

## Master layout dan urutan konten

| Bagian | Desktop (12 kolom) | Tablet/mobile dan catatan |
| --- | --- | --- |
| Navbar | Floating capsule navigation | Menu ringkas bila ruang tidak cukup; akses keyboard tetap tersedia |
| Hero | Cinematic asymmetric 7:5 (teks/visual) | Tablet 4:4 jika muat, mobile teks + CTA dahulu lalu visual; dekorasi dapat disederhanakan |
| Karya unggulan | Interactive showcase 8:4 (preview/thumbnail) | Preview di atas daftar pemilih ketika ruang sempit; seluruh pilihan tetap dapat diakses |
| Tentang | Editorial split 7:5 (narasi/foto atau avatar) | Susun ulang bila sempit; foto asli menunggu aset, karakter anonim bukan foto pemilik |
| Keahlian | Modular grid 4:4:4 | Dua atau satu kolom sesuai ruang; kategori mengikuti data asli |
| Perjalanan | Vertical timeline | Alur vertikal, hanya pengalaman/perjalanan yang terkonfirmasi |
| Karya | Galeri hingga tiga kolom | Dua jika cukup ruang di tablet, satu di mobile; gambar asli tetap dominan |
| Kontak | Split 7:5 (formulir/saluran kontak) | Susun vertikal bila sempit, label dan aksi tetap jelas |
| Footer | Minimal horizontal | Tumpuk bila ruang sempit |
| Halaman detail karya (terpisah) | Satu kolom utama dengan lebar baca terkontrol | Navigasi kembali, narasi dan screenshot responsif; tanpa ornamen dominan |

Urutan DOM mengikuti alur informasi dan fokus keyboard. Visual artistik murni tidak mengambil fokus. Data sementara hanya dipakai selama pengembangan; sembunyikan bagian publik yang belum memiliki data asli. Jangan menambahkan navigasi atau fitur baru di luar scope yang disepakati. Pembagian tablet selain hero adalah pedoman adaptasi, bukan ukuran panel final.

## Shape system

| Radius | Fungsi |
| --- | --- |
| 0px | Garis editorial dan dekorasi abstrak |
| 8px | Thumbnail dan elemen kecil |
| 16–20px | Kartu proyek |
| 24–28px | Kontainer besar |
| Full / pill | Tombol, tag dan navigasi tertentu |

Radius komponen individual, ukuran kontrol, dan varian mengikuti [Component Design System v1.7](panduan_component_design.md) yang telah disetujui. Jangan memotong indikator fokus, isi, atau interaksi untuk memaksakan radius.

## Aturan LC-01–LC-12

| ID | Aturan |
| --- | --- |
| LC-01 | Menggunakan Hybrid Cinematic Bento. |
| LC-02 | Menggunakan grid responsif 12–8–4. |
| LC-03 | Komposisi asimetris harus memiliki keseimbangan visual. |
| LC-04 | Tidak memaksakan semua section menggunakan Bento. |
| LC-05 | Hero menjadi area paling ekspresif. |
| LC-06 | Screenshot karya menjadi fokus utama showcase. |
| LC-07 | Menggunakan negative space secara konsisten. |
| LC-08 | Dekorasi tidak menutupi konten dan kontrol. |
| LC-09 | Tidak menggunakan horizontal scroll sebagai navigasi utama. |
| LC-10 | Menjaga urutan baca dan fokus keyboard. |
| LC-11 | Mengikuti Color System dan Typography System. |
| LC-12 | Mendukung responsivitas dan pembesaran teks. |

## Pemeriksaan implementasi (belum dilakukan)

- Uji viewport sempit (termasuk 320 CSS px), batas breakpoint, desktop lebar, dan pembesaran teks 200%; jangan memotong atau membuat overflow horizontal pada konten utama.
- Uji menu mobile, kontrol thumbnail, urutan fokus dan CTA, pembungkusan teks, kontras di atas gradien, serta pengurangan animasi.
- Jangan membalik urutan visual dan DOM secara tidak logis; konten utama dan kontrol tetap dapat dioperasikan tanpa mengandalkan hover.
- Periksa layout dengan konten proyek yang benar-benar tersedia, gambar dengan berbagai rasio, teks panjang, serta state kosong dan error. Placeholder tidak menjadi klaim pengalaman nyata.
- Belum ada implementasi, mockup final atau audit aksesibilitas. Component Design System v1.7 telah disetujui; [Motion & Interaction v1.8](panduan_motion_interaction.md) telah disetujui. Dekorasi dan animasi tidak boleh mengubah urutan baca, menyebabkan layout shift, atau menutupi kontrol.

Rujukan internal: [spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_art_direction.md), [Color System](panduan_color_system.md), [Typography System](panduan_typography_system.md), [panduan konten](panduan_konten_personal_branding.md), dan [prompt visualisasi](prompt_visualisasi_google_flow.md).
