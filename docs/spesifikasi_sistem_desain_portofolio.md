# Spesifikasi Sistem dan Desain Portofolio

## Tujuan

Membangun portofolio pribadi Farrel R P sebagai **Frontend Developer**. Recruiter perlu dapat memahami profil, melihat kualitas implementasi antarmuka, mempelajari kontribusi pada proyek, dan menemukan saluran kontak dengan mudah.

Website portofolio merupakan proyek utama. Aplikasi contoh dalam draft awal tidak termasuk pekerjaan membangun aplikasi terpisah.

## Teknologi dan struktur konten

- React untuk komponen dan interaksi antarmuka.
- Tailwind CSS untuk styling responsif dan penerapan design tokens.
- Konten profil, keahlian, pengalaman, proyek, dan kontak dipisahkan dari komponen tampilan.
- Bahasa Indonesia digunakan pada navigasi, tombol, formulir, pesan validasi, dan konten. Nama teknologi tetap mengikuti nama aslinya.
- Struktur teks disiapkan agar bahasa tambahan dapat diterapkan kemudian. Tombol pergantian bahasa belum termasuk versi pertama.
- Situs dapat dibangun sebagai frontend statis. Formulir yang mengirim pesan membutuhkan integrasi layanan atau endpoint yang ditentukan kemudian; kredensial rahasia tidak disimpan pada frontend.

## Konsep visual

**Cozy Bento & Dark Showcase:** latar gelap bernuansa ungu, kartu modular membulat, ruang lega, pratinjau karya dominan, dan interaksi lembut. Alur baca tetap runtut dari atas ke bawah.

### Design tokens

```css
:root {
  --bg-canvas: #0B0A10;
  --bg-card: #14121D;
  --bg-card-elevated: #1C1929;
  --bg-pill: #231F33;
  --border-subtle: rgba(168, 139, 250, 0.14);
  --border-active: rgba(168, 139, 250, 0.45);
  --text-primary: #F8FAFC;
  --text-secondary: #A1A1AA;
  --text-muted: #71717A;
  --accent-primary: #8B5CF6;
  --accent-hover: #7C3AED;
  --accent-soft: #C4B5FD;
  --accent-mint: #34D399;
}
```

Warna merupakan acuan awal. Kontras teks dan tombol harus diperiksa pada implementasi; warna muted tidak digunakan untuk informasi penting bila kontrasnya tidak memenuhi kebutuhan keterbacaan.

### Tipografi dan bentuk

| Elemen | Font | Desktop / Mobile |
| --- | --- | --- |
| Judul hero | Plus Jakarta Sans, 700 | 52px / 34px |
| Judul bagian | Plus Jakarta Sans, 700 | 32px / 24px |
| Judul kartu | Plus Jakarta Sans, 600 | 20px / 18px |
| Isi | Inter, 400 | 16px / 16px |
| Tag | Inter, 500 | 12px / 12px |

Gunakan radius 24–28px pada kontainer besar, 16–20px pada kartu proyek, dan bentuk kapsul untuk tombol serta tag. Hindari penggunaan banyak font tambahan.

## Struktur halaman

1. **Navigasi mengambang:** nama personal dan tautan Beranda, Tentang, Keahlian, Karya, Kontak. Menu mobile dapat dioperasikan dengan keyboard.
2. **Hero:** nama, peran Frontend Developer, deskripsi ringkas, tombol Lihat Karya dan Hubungi Saya. Status ketersediaan hanya ditampilkan setelah dikonfirmasi.
3. **Karya unggulan:** banner bento berisi preview proyek. Thumbnail mengganti gambar utama. Sebelum aset asli tersedia, gunakan ilustrasi antarmuka netral dengan label placeholder.
4. **Tentang:** narasi singkat tentang fokus frontend dan pendekatan belajar atau bekerja; foto/avatar menyusul.
5. **Keahlian:** kelompok kemampuan relevan yang telah dikonfirmasi. Hindari persentase kemampuan yang tidak memiliki dasar.
6. **Perjalanan:** pengalaman atau perjalanan belajar faktual. Jangan menampilkan tahun dan jabatan contoh sebagai riwayat nyata.
7. **Karya:** grid hingga tiga kolom pada desktop, dua jika ruang cukup pada tablet, dan satu pada ponsel. Siapkan tiga slot sementara; jumlah karya publik mengikuti materi asli.
8. **Kontak:** formulir Nama, Email, Pesan, serta saluran kontak asli.
9. **Halaman detail karya:** tujuan, peran/kontribusi, fitur, teknologi, tantangan implementasi, solusi, hasil, screenshot, serta demo dan repositori jika tersedia. Sediakan navigasi kembali ke daftar karya.

## Perilaku dan kualitas

- Hover kartu: pergeseran ke atas maksimal 4px dan perubahan border sekitar 250ms.
- Fokus keyboard terlihat jelas; informasi atau aksi tidak hanya tersedia lewat hover.
- Pengaturan `prefers-reduced-motion` mengurangi atau meniadakan gerakan yang tidak diperlukan.
- Thumbnail preview berupa tombol berlabel dengan status pilihan yang dapat dipahami pembaca layar.
- Gambar memiliki teks alternatif sesuai fungsinya dan ukuran yang mencegah pergeseran tata letak.
- Gunakan struktur heading semantik dan label formulir yang terhubung dengan input.
- Formulir memiliki validasi, status mengirim, sukses, dan gagal. Pesan sukses hanya muncul setelah layanan mengonfirmasi pengiriman.
- Tombol demo, repositori, dan sosial hanya aktif jika tujuan valid tersedia.
- Halaman memiliki judul, deskripsi, favicon, dan metadata berbagi yang sesuai.

## Kriteria selesai versi pertama

- Tata letak nyaman pada ponsel dan desktop tanpa overflow horizontal.
- Navigasi, preview, detail karya, dan tombol kembali berfungsi.
- Konten publik menggunakan data asli; placeholder dibersihkan atau bagian yang belum siap disembunyikan.
- Tidak ada karya, pengalaman, metrik, atau keterampilan rekaan yang disajikan sebagai fakta.
- Kontak dan pengiriman formulir diverifikasi dengan layanan yang dipilih.
- Alur utama dapat digunakan dengan keyboard dan pengaturan pengurangan animasi dihormati.

## Pengembangan opsional

Pilihan bahasa, tema terang, CMS, dan fitur tambahan dipertimbangkan setelah versi pertama selesai. Fitur tersebut belum menjadi kewajiban implementasi awal.
