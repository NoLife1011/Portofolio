# Panduan Motion & Interaction System v1.8

## Ringkasan praktis

Gunakan animasi Midnight Flow yang lembut dan berbasis CSS. Pastikan konten segera dapat digunakan, preview dipilih manual, dan pengaturan pengurangan animasi dihormati.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui oleh pemilik. **Midnight Flow Motion** adalah sistem gerakan untuk Neo-Japanese Midnight Bento, dengan Organic Flow, Ambient Glow, Layered Reveal dan Brush Reveal. Pertahankan Hybrid Art Direction, Anonymous Character, Subtle Otaku, Midnight Blue, Cinematic Brush Typography, Hybrid Cinematic Bento dan Cinematic Minimalist Components. Gerakan artistik organik dan sinematik; umpan balik fungsional cepat. Ini spesifikasi, bukan implementasi atau bukti performa.

## Hero entrance

| Elemen dekoratif | Mulai | Selesai |
| --- | ---: | ---: |
| Background glow | 0ms | 500ms |
| Lunar ornament | 100ms | 550ms |
| Cinematic brush | 180ms | 780ms |
| Anonymous Character | 250ms | 850ms |
| Informasi profil dan CTA | Langsung tersedia | Tidak menunggu animasi |

Nama, peran, deskripsi, heading informatif, navigasi dan CTA tampil dan dapat dioperasikan sejak awal. Tidak ada preloader dekoratif yang memblokir. Timeline hanya untuk dekorasi dan bukan penghalang interaksi; aset statis adalah fallback. Reduced motion langsung memakai keadaan akhir statis. Jangan mengulang pembuka setiap perubahan state.

## Timing dan easing

| Token | Durasi | Penggunaan |
| --- | ---: | --- |
| Instant | 0ms | Fokus dan informasi penting |
| Fast | 120ms | Respons tombol |
| Quick | 180ms | Menu dan perubahan state |
| Normal | 250ms | Card hover dan preview |
| Smooth | 400ms | Reveal dekoratif |
| Cinematic | 600ms | Brush dan ilustrasi |

| Easing | Nilai | Fungsi |
| --- | --- | --- |
| Linear | `linear` | Laju konstan jika diperlukan |
| Standard | `cubic-bezier(0.4, 0, 0.2, 1)` | Perubahan state fungsional |
| Cinematic | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrance artistik |
| Exit | `cubic-bezier(0.4, 0, 1, 1)` | Keluar dekoratif |

Durasi pada timeline hero dapat berbeda dari token umum sesuai rangkaian yang disetujui.

## Micro-interaction

| Interaksi | Efek | Durasi |
| --- | --- | ---: |
| Button hover | Perubahan warna | 120ms |
| Button press | Active state | 120ms |
| Project card hover | Lift maksimal 4px, border | 250ms |
| Icon hover | Pergeseran maksimal 3px | 180ms |
| Thumbnail selection | Border dan indikator aktif | 180ms |
| Project preview | Crossfade | 250ms |
| Input focus | Fokus langsung terlihat | 0ms |
| Mobile menu | Fade dan slide ringan | 180ms |

Hanya elemen interaktif diberi affordance hover. Gunakan state warna yang disetujui. Update pilihan thumbnail secara manual; state pilihan langsung berubah, transisi hanya visual. Tidak ada carousel otomatis default. Focus ring tidak dianimasikan atau dipotong. Pertahankan area sentuh 44×44px dan navigasi keyboard. Hindari magnetic button dan custom cursor pengganti pointer asli. Feedback loading, error, success mengikuti kondisi nyata; tidak menunda informasi penting demi efek.

## Scroll dan ambient

- Scroll reveal hanya pada dekorasi, sekali saat masuk viewport, 400ms dan perpindahan maksimal 12px. Informasi tersedia ketika JavaScript atau animasi gagal. Tidak menggunakan scroll hijacking atau scroll snap paksa.
- Parallax bersifat opsional pada desktop, maksimal 12px; hilangkan pada mobile dan reduced motion. Hindari perpindahan yang mengubah alur layout atau target interaksi.
- Ambient default satu rangkaian singkat maksimal 4 detik, tanpa pengulangan otomatis. Gerakan berulang opsional dengan kontrol penghenti yang jelas; penuhi kebutuhan jeda, berhenti atau sembunyikan yang relevan. Hentikan dekorasi ketika tidak terlihat; tidak ada kedipan/strobo.

## Intensitas per section

| Bagian | Skala panduan |
| --- | ---: |
| Navbar | 15% |
| Hero | 85% |
| Karya unggulan | 50% |
| Tentang | 25% |
| Keahlian | 15% |
| Perjalanan | 30% |
| Karya | 35% |
| Detail karya | 10% |
| Kontak | 15% |
| Footer | 5% |

Angka adalah skala konseptual, bukan kuota elemen yang harus bergerak.

## Teknologi dan performa

CSS-first: CSS Transition untuk state, Keyframes untuk brush reveal/ambient, Tailwind CSS untuk styling dan motion, Intersection Observer untuk mendeteksi viewport, React state untuk menu dan pilihan preview. Motion library opsional jika benar-benar dibutuhkan; GSAP, WebGL dan Three.js bukan dependensi wajib. Prioritaskan transform dan opacity, hindari animasi layout yang tidak perlu, dan hentikan dekorasi di luar area terlihat. Sediakan keadaan statis yang lengkap, termasuk tanpa JavaScript untuk konten yang dapat dirender.

```css
:root {
  --motion-fast: 120ms;
  --motion-quick: 180ms;
  --motion-normal: 250ms;
  --motion-smooth: 400ms;
  --motion-cinematic: 600ms;

  --ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-cinematic: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);

  --motion-card-lift: 4px;
  --motion-reveal-distance: 12px;
  --motion-parallax-max: 12px;
}
```

## Aksesibilitas dan responsive motion

- Hormati `prefers-reduced-motion: reduce` sejak awal dan ketika preferensi berubah; dekorasi langsung menuju keadaan statis, hilangkan parallax dan perpindahan dekoratif, pertahankan state dan fungsi. Jangan sekadar mempercepat animasi yang tidak diperlukan.
- Pastikan fokus langsung tampak, urutan fokus logis, label dan status jelas, serta tindakan tidak tertunda. Motion tidak boleh menjadi satu-satunya pembawa informasi. Informasi utama tidak tersembunyi sampai efek selesai.
- Pada perangkat sentuh, jangan mengandalkan hover; sederhanakan ornamen dan pertahankan respons aksi. Uji kontras di setiap keadaan yang relevan, termasuk saat crossfade.
- Target WCAG 2.2 AA; tambahan desain reduced motion juga mengurangi risiko ketidaknyamanan. Kontrol gerakan otomatis mengikuti kebutuhan kriteria 2.2.2: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html. Tidak ada klaim kepatuhan sebelum audit.

## Aturan MI-01–MI-14

| ID | Peraturan |
| --- | --- |
| MI-01 | Menggunakan Midnight Flow Motion. |
| MI-02 | Gerakan artistik bersifat organik dan sinematik. |
| MI-03 | Interaksi fungsional memberikan respons cepat. |
| MI-04 | Menggunakan motion tokens secara konsisten. |
| MI-05 | Hero menjadi area motion paling ekspresif. |
| MI-06 | Animasi tidak menghambat akses konten. |
| MI-07 | Tidak menggunakan preloader dekoratif yang memblokir halaman. |
| MI-08 | Tidak menggunakan scroll hijacking. |
| MI-09 | Menghormati `prefers-reduced-motion`. |
| MI-10 | Gerakan berulang harus dapat dikontrol sesuai kebutuhan aksesibilitas. |
| MI-11 | Mengutamakan pendekatan CSS-first. |
| MI-12 | Tidak menggunakan efek kedipan atau strobo. |
| MI-13 | Menyederhanakan animasi pada mobile. |
| MI-14 | Menguji performa dan aksesibilitas animasi sebelum publikasi. |

## Pemeriksaan implementasi (belum dilakukan)

- Uji keadaan awal hero dan fallback tanpa animasi; seluruh informasi dan CTA langsung tersedia.
- Uji keyboard, pointer, sentuhan, focus-visible, preview manual, menu dan state asinkron formulir; pastikan fungsi tetap berjalan pada reduced motion.
- Uji viewport sempit dan perangkat nyata, preferensi motion, kontrol penghenti, perpindahan layout, performa saat scroll, serta animasi dekoratif yang keluar viewport.
- Periksa kontras di atas gradien/ilustrasi dan seluruh state; pastikan tidak ada kedipan dan ornamen tidak menghalangi isi.
- Mockup statis tidak dapat membuktikan gerakan, performa, atau aksesibilitas. Implementasi React belum dibuat.

Rujukan: [Spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_art_direction.md), [Color System](panduan_color_system.md), [Typography System](panduan_typography_system.md), [Layout & Composition](panduan_layout_composition.md), [Component Design](panduan_component_design.md), [Panduan visualisasi](prompt_visualisasi_google_flow.md).
