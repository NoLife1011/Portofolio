# Panduan Color System & Accessibility v1.4

## Ringkasan praktis

Gunakan palet Midnight Blue dan token warna yang disetujui. Merah, kuning, dan hijau digunakan untuk status. Periksa kontras teks, tombol, dan fokus pada tampilan sebenarnya.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status

Disetujui pemilik pada tahap Color System v1.4. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid, Anonymous Character, intensitas otaku Subtle, bahasa Indonesia, dan target recruiter tetap berlaku. Aturan CS-01–CS-10 berlaku sebagai acuan desain. Proporsi warna adalah panduan estetika, bukan kuota piksel. Validasi di browser dan audit aksesibilitas website belum dilakukan.

## Master palette

| Nama | HEX | Fungsi |
| --- | --- | --- |
| Midnight Black | `#02060E` | Canvas, negative space |
| Deep Navy | `#081322` | Kartu dan permukaan utama |
| Night Slate | `#10233D` | Elevated surface, pill, dropdown |
| Midnight Blue | `#0356C5` | Aksen utama dan CTA |
| Interactive Blue | `#2563EB` | Hover CTA |
| Electric Blue | `#3B82F6` | Ornamen dan aksen, bukan tombol teks putih normal |
| Azure Blue | `#60A5FA` | Highlight pada latar gelap |
| Moonlight Blue | `#93C5FD` | Tautan, aksen lembut |
| Pale Moonlight | `#BFDBFE` | Fokus dan refleksi |
| Snow White | `#F1F5F9` | Teks utama |

Proporsi: 60% canvas/ruang negatif, 30% surface dan struktur, 10% aksen, interaksi dan cahaya. Gunakan warna solid sebagai default. Identitas monokrom biru; warna merah, kuning, hijau hanya untuk status. Palet ungu dan kombinasi neon cyan/merah sebelumnya bukan default.

## Design tokens

Nilai berikut adalah spesifikasi token, bukan implementasi website. Nama token kompatibel dengan spesifikasi sebelumnya; token yang berulang sebagai alias mengacu pada nilai yang sama.

```css
:root {
  --bg-canvas: #02060E;
  --bg-card: #081322;
  --bg-card-elevated: #10233D;
  --bg-pill: #10233D;
  --bg-accent: #0356C5;
  --text-primary: #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted: #8294AC;
  --text-link: #93C5FD;
  --text-on-accent: #FFFFFF;
  --text-disabled: #64748B;
  --accent-primary: #0356C5;
  --accent-hover: #2563EB;
  --accent-active: #0848A8;
  --accent-electric: #3B82F6;
  --accent-azure: #60A5FA;
  --accent-soft: #93C5FD;
  --focus-ring: #BFDBFE;
  --border-functional: #52749A;
  --border-subtle: rgba(147, 197, 253, 0.14);
  --border-active: #52749A;
  --bg-disabled: #10233D;
  --status-success: #86EFAC;
  --bg-success: #10291F;
  --status-warning: #FCD34D;
  --bg-warning: #2C2515;
  --status-error: #FCA5A5;
  --bg-error: #301C24;
  --status-info: #93C5FD;
  --bg-info: #10233D;
  --gradient-midnight: linear-gradient(135deg, #02060E 0%, #0356C5 100%);
  --gradient-glow: radial-gradient(ellipse at 70% 30%, #0356C5 0%, #10233D 50%, #02060E 100%);
  --gradient-surface: linear-gradient(180deg, #10233D 0%, #081322 100%);
  --gradient-lunar: linear-gradient(135deg, #93C5FD 0%, #0356C5 50%, #02060E 100%);
}
```

`--border-subtle` dipakai hanya sebagai dekorasi. `--border-active` diselaraskan dengan border fungsional untuk batas komponen, bukan pengganti focus ring. Nama token baru, nilai alias, dan sudut/posisi CSS gradien merupakan normalisasi dokumentasi dari simulasi warna yang telah disetujui, bukan perubahan palet atau layout final.

## Interaksi

| State CTA | Background | Teks | Batas / indikator |
| --- | --- | --- | --- |
| Default | `#0356C5` | `#FFFFFF` | `#52749A` bila batas diperlukan |
| Hover | `#2563EB` | `#FFFFFF` | Batas tetap terlihat |
| Active | `#0848A8` | `#FFFFFF` | Batas tetap terlihat |
| Focus-visible | Sesuai state | Sesuai state | Ring `#BFDBFE`, rekomendasi awal 2px dengan offset 2px |
| Disabled | `#10233D` | `#64748B` | Tidak interaktif secara semantik |

CTA biru di atas surface navy/elevated memerlukan batas yang kontras terhadap permukaan luar jika batas dibutuhkan untuk mengenali kontrol. Border fungsional mencapai setidaknya 3:1 terhadap tiga permukaan gelap utama, tetapi tidak otomatis memenuhi kontras terhadap setiap gradien. Uji semua sisi batas yang relevan dan gunakan zona gelap solid di belakang kontrol bila perlu. Ring fokus tidak boleh terpotong, tertutup atau tertukar dengan hover. Jangan menggunakan warna saja untuk menyatakan state. Teks disabled hanya untuk kontrol yang benar-benar tidak aktif; informasi penting tetap terbaca.

## Gradient system

| Nama | Token | Penerapan |
| --- | --- | --- |
| Midnight Signature | `--gradient-midnight` | Hero dan identitas utama |
| Midnight Glow | `--gradient-glow` | Cahaya abstrak, atmosfer |
| Silent Surface | `--gradient-surface` | Kartu tertentu dan kontak |
| Lunar Reflection | `--gradient-lunar` | Ilustrasi dan ornamen |

Hindari gradien pada semua kartu. Letakkan teks sekunder/muted dan CTA di area gelap yang lolos kontras atau tambahkan backing solid. Periksa titik kontras terendah pada seluruh area teks, termasuk gambar, overlay dan state animasi. Jangan menaruh teks di atas lunar reflection tanpa pengujian.

## Semantic colors

| Status | Teks/ikon | Surface | Contoh |
| --- | --- | --- | --- |
| Success | `#86EFAC` | `#10291F` | Pesan berhasil dikirim |
| Warning | `#FCD34D` | `#2C2515` | Periksa kembali informasi |
| Error | `#FCA5A5` | `#301C24` | Pesan belum terkirim |
| Information | `#93C5FD` | `#10233D` | Sedang mengirim pesan |

Status harus memiliki label yang dapat dipahami, bukan hanya perubahan warna. Pada formulir, hubungkan error ke field terkait dan sampaikan perubahan status secara aksesibel. Sukses hanya muncul setelah layanan mengonfirmasi pengiriman.

## Contrast testing

Target WCAG 2.2 AA: 4.5:1 untuk teks biasa, 3:1 untuk teks besar (minimal 18pt regular atau 14pt bold), serta 3:1 untuk informasi visual nonteks yang diperlukan untuk mengenali komponen/state. Kontrol yang benar-benar inactive memiliki pengecualian. Referensi: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), khususnya SC 1.4.1, 1.4.3, 1.4.11, 2.4.7 dan 2.4.11. Rasio dihitung dari luminansi relatif sRGB: (L terang + 0.05) / (L gelap + 0.05); keputusan lulus memakai nilai sebelum pembulatan.

| Penggunaan | Foreground | Background | Rasio | Evaluasi |
| --- | --- | --- | ---: | --- |
| Teks utama | `#F1F5F9` | `#02060E` | 18.52:1 | Lulus (4.5:1) |
| Teks sekunder | `#94A3B8` | `#081322` | 7.27:1 | Lulus (4.5:1) |
| Teks muted | `#8294AC` | `#10233D` | 5.10:1 | Lulus (4.5:1) |
| Teks tombol utama | `#FFFFFF` | `#0356C5` | 6.69:1 | Lulus (4.5:1) |
| Teks hover | `#FFFFFF` | `#2563EB` | 5.17:1 | Lulus (4.5:1) |
| Teks active | `#FFFFFF` | `#0848A8` | 8.39:1 | Lulus (4.5:1) |
| Tautan | `#93C5FD` | `#10233D` | 8.76:1 | Lulus (4.5:1) |
| Teks putih pada Electric Blue | `#FFFFFF` | `#3B82F6` | 3.68:1 | Tidak lulus (4.5:1) |
| Teks sekunder pada Midnight Blue | `#94A3B8` | `#0356C5` | 2.61:1 | Tidak lulus (4.5:1) |
| Border terhadap canvas | `#52749A` | `#02060E` | 4.18:1 | Lulus (3:1) |
| Border terhadap kartu | `#52749A` | `#081322` | 3.84:1 | Lulus (3:1) |
| Border terhadap elevated | `#52749A` | `#10233D` | 3.25:1 | Lulus (3:1) |
| Isi CTA terhadap kartu (tanpa batas) | `#0356C5` | `#081322` | 2.79:1 | Tidak lulus (3:1) |
| Isi CTA terhadap elevated (tanpa batas) | `#0356C5` | `#10233D` | 2.36:1 | Tidak lulus (3:1) |
| Ring terhadap biru utama | `#BFDBFE` | `#0356C5` | 4.70:1 | Lulus (3:1) |
| Success | `#86EFAC` | `#10291F` | 11.01:1 | Lulus (4.5:1) |
| Warning | `#FCD34D` | `#2C2515` | 10.53:1 | Lulus (4.5:1) |
| Error | `#FCA5A5` | `#301C24` | 8.40:1 | Lulus (4.5:1) |
| Information | `#93C5FD` | `#10233D` | 8.76:1 | Lulus (4.5:1) |

Kontras pasangan solid bukan sertifikasi atau audit website. Saat implementasi, periksa warna hasil komposit, seluruh state, fokus keyboard, ukuran teks, pembesaran, reflow, dan pesan status. Tautan dalam paragraf perlu pembeda nonwarna (misalnya underline). Warna muted tidak digunakan pada ujung gradien yang terang tanpa permukaan pendukung.

## Color System Rules

| ID | Peraturan |
| --- | --- |
| CS-01 | Midnight Blue menjadi identitas warna utama. |
| CS-02 | Menggunakan semantic design tokens secara konsisten. |
| CS-03 | Mengutamakan pendekatan monochromatic blue. |
| CS-04 | Menggunakan proporsi 60:30:10 sebagai panduan. |
| CS-05 | Gradient hanya digunakan pada area terpilih. |
| CS-06 | Tidak menggunakan efek neon secara berlebihan. |
| CS-07 | Warna status tidak digunakan sebagai dekorasi. |
| CS-08 | Menargetkan standar aksesibilitas WCAG 2.2 AA. |
| CS-09 | Setiap komponen interaktif memiliki state warna yang jelas. |
| CS-10 | Warna tidak menjadi satu-satunya indikator informasi. |

## Pembahasan berikutnya

Typography System v1.5, Layout & Composition v1.6, dan Component Design System v1.7 telah disetujui. Gunakan [panduan tipografi](panduan_typography_system.md), [panduan layout](panduan_layout_composition.md), dan [panduan komponen](panduan_component_design.md) untuk penerapan token. Nilai warna tetap mengikuti v1.4; [Motion & Interaction v1.8](panduan_motion_interaction.md) telah disetujui. Uji kontras pada setiap frame/state yang relevan; nilai warna tetap mengikuti v1.4.
