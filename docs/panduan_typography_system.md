# Panduan Typography System v1.5 — Cinematic Brush

## Ringkasan praktis

Gunakan Plus Jakarta Sans untuk heading, Inter untuk isi dan kontrol, serta Knewave untuk aksen artistik. Yuji Boku bersifat opsional. Ikuti ukuran responsif dan spacing yang disetujui.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui oleh pemilik setelah eksplorasi tiga referensi tipografi. Referensi terakhir dengan sapuan kuas ekspresif menjadi arah utama; bukan Hybrid Cinematic Typography yang menggabungkan ketiga referensi. Font asli poster tidak teridentifikasi. Pemilihan Knewave, Plus Jakarta Sans, Inter, dan Yuji Boku opsional merupakan adaptasi yang telah disetujui, bukan klaim bahwa font tersebut identik dengan referensi.

Konsep Neo-Japanese Midnight Bento, Color System v1.4, Hybrid Art Direction, Anonymous Character, intensitas otaku Subtle, bahasa Indonesia, dan target recruiter tetap berlaku. Belum ada implementasi atau audit browser. Layout & Composition v1.6 telah disetujui; gunakan [panduan layout](panduan_layout_composition.md) untuk breakpoint dan ruang konten.

## Font family dan peran

| Peran | Font | Weight | Penggunaan |
| --- | --- | --- | --- |
| Expressive | Knewave | 400 | Teks artistik, terutama hero; tidak menyampaikan informasi penting secara tunggal |
| Display | Plus Jakarta Sans | 600–800 | Nama, heading informatif, judul section dan proyek |
| Functional | Inter | 400–600 | Paragraf, navigasi, label, tombol, formulir dan detail proyek |
| Cultural (opsional) | Yuji Boku | 400 | Aksara Jepang dekoratif, makna harus diperiksa |

Rujukan spesimen: [Knewave](https://fonts.google.com/specimen/Knewave), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), [Inter](https://fonts.google.com/specimen/Inter), [Yuji Boku](https://fonts.google.com/specimen/Yuji+Boku). Water Brush sempat dieksplorasi, tetapi bukan font default yang disetujui. Jangan menyalin karakter atau grafis franchise sebagai aset portofolio.

## Hierarki responsif

| Elemen | Font | Desktop | Mobile | Weight acuan |
| --- | --- | --- | --- | --- |
| Artistic display | Knewave | 80–112px | 40–56px | 400 |
| Hero heading | Plus Jakarta Sans | 52px | 34px | 700 |
| Page heading | Plus Jakarta Sans | 40px | 28px | 700 |
| Section heading | Plus Jakarta Sans | 32px | 24px | 700 |
| Card heading | Plus Jakarta Sans | 20px | 18px | 600 |
| Body | Inter | 16px | 16px | 400 |
| Navigation | Inter | 14px | 16px | 500 |
| Button | Inter | 14px | 14px | 600 |
| Caption | Inter | 12px | 12px | 400 |
| Tag | Inter | 12px | 12px | 500 |
| Form input | Inter | 16px | 16px | 400 |
| Japanese accent (opsional) | Yuji Boku | 32–64px | 20–32px | 400 |

Gunakan satuan relatif rem (acuan 16px pada root default). Angka merupakan ukuran acuan desain, bukan batas pembesaran pengguna. Ukuran tag, input, dan weight rinci yang belum dituliskan dalam usulan terakhir dipertahankan sebagai acuan dari spesifikasi sebelumnya. Sesuaikan pembungkusan dan ruang tersedia; tidak boleh memotong informasi atau menyebabkan overflow.

## Spacing

| Elemen | Line height | Letter spacing |
| --- | --- | --- |
| Brush typography | 1.10 | Normal |
| Hero heading | 1.15 | -0.035em |
| Section heading | 1.25 | -0.025em |
| Card heading | 1.35 | -0.015em |
| Body text | 1.65 | Normal |
| Button | 1.40 | Normal |
| Editorial label | 1.50 | +0.10em |
| Japanese accent | 1.50 | Normal |

## Design tokens

Contoh CSS yang disetujui sebagai titik awal, bukan implementasi. Interpolasi clamp mengikuti lebar viewport; pada breakpoint layout v1.6, sesuaikan dengan rentang ukuran acuan di atas, khususnya artistic display pada mobile dan desktop. Jangan memaksa satu baris apabila ruang tidak cukup.

```css
:root {
  --font-expressive: "Knewave", cursive;
  --font-display: "Plus Jakarta Sans", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-japanese: "Yuji Boku", serif;

  --text-artistic: clamp(2.5rem, 7vw, 7rem);
  --text-hero: clamp(2.125rem, 4vw, 3.25rem);
  --text-heading: clamp(1.5rem, 3vw, 2rem);
  --text-body: 1rem;
  --text-caption: 0.75rem;

  --leading-heading: 1.15;
  --leading-body: 1.65;
}
```

## Komposisi dan intensitas artistik

Teks brush membangun first impression pada hero. Nama, peran Frontend Developer, deskripsi dan CTA tetap menggunakan tipografi informatif. Lapisan teks dekoratif boleh berinteraksi dengan siluet dan motif abstrak, tetapi tidak boleh menutupi informasi, kontrol atau screenshot. Contoh kata “Midnight” dan “creation” adalah eksplorasi dekoratif, bukan slogan atau klaim final. Aksara Jepang bersifat opsional; label dan informasi utama tetap berbahasa Indonesia.

| Bagian | Intensitas dekoratif acuan |
| --- | ---: |
| Hero | 90% |
| Karya unggulan | 25% |
| Tentang | 20% |
| Keahlian | 0% |
| Perjalanan | 10% |
| Daftar karya | 10% |
| Detail karya | 0% |
| Kontak | 20% |
| Footer | 10% |

Angka hanya menggambarkan bobot ekspresi artistik, bukan persentase jumlah teks, luas layar, atau kewajiban membuat aset di semua bagian. Detail letak dan motif belum final.

## Aturan TS-01–TS-12

| ID | Aturan |
| --- | --- |
| TS-01 | Cinematic Brush menjadi identitas artistik tipografi. |
| TS-02 | Knewave digunakan untuk teks dekoratif berukuran besar. |
| TS-03 | Plus Jakarta Sans digunakan untuk heading informatif. |
| TS-04 | Inter digunakan untuk konten dan antarmuka. |
| TS-05 | Yuji Boku bersifat opsional untuk aksara Jepang. |
| TS-06 | Mengizinkan komposisi teks abstrak dan berlapis. |
| TS-07 | Ilustrasi tidak boleh menutupi informasi penting. |
| TS-08 | Efek brush dibatasi pada area artistik. |
| TS-09 | Mengikuti Color System v1.4. |
| TS-10 | Mendukung pembesaran teks hingga 200% tanpa kehilangan fungsi. |
| TS-11 | Mengoptimalkan pemuatan font dan menyediakan fallback. |
| TS-12 | Mengutamakan aset tipografi orisinal atau berizin. |

## Pemeriksaan implementasi (belum dilakukan)

- Gunakan heading HTML semantik; teks dekoratif duplikat dapat disembunyikan dari pembaca layar. Konten bermakna tidak disembunyikan.
- Uji font sebenarnya, fallback, wrapping, pembesaran 200%, viewport sempit, kontras teks dan kontrol sesuai Color System, serta ketiadaan overlap pada informasi penting.
- Muat hanya keluarga dan weight yang digunakan; Yuji Boku tidak wajib dimuat bila tidak ada aksara Jepang. Periksa lisensi, optimasi aset dan pergeseran tata letak ketika font dimuat.
- Uji preferensi pengguna, termasuk pengurangan animasi. Brush reveal hanya dekoratif dan mengikuti [Motion & Interaction v1.8](panduan_motion_interaction.md). Heading informatif tetap tersedia sejak awal. Jangan menyatakan lulus audit WCAG sebelum pengujian nyata.
- Mockup adalah referensi, bukan bukti karya asli atau aset final.
