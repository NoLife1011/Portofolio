# Panduan Component Design System v1.7

## Ringkasan praktis

Buat komponen yang bisa dipakai ulang dengan gaya Cinematic Minimalist. Tombol, kartu, navigasi, preview, dan formulir perlu mendukung keyboard, fokus terlihat, dan state yang jelas. Target area sentuh 44 × 44 px.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan ruang lingkup

Disetujui oleh pemilik. **Cinematic Minimalist Components** menggabungkan Soft Bento sebagai dasar fungsional, Editorial sebagai struktur informasi, dan Cinematic sebagai aksen artistik selektif. Konsep Neo-Japanese Midnight Bento, Art Direction Hybrid / Anonymous Character / Subtle, Color System v1.4, Cinematic Brush Typography v1.5, Hybrid Cinematic Bento v1.6, React + Tailwind CSS, audiens recruiter, serta bahasa Indonesia tetap berlaku. Contoh komponen adalah spesifikasi desain, bukan implementasi atau data proyek nyata. [Motion & Interaction v1.8](panduan_motion_interaction.md) telah disetujui dan mengatur durasi, easing, serta perilaku gerakan.

## Button system

| Varian | Penggunaan | Tampilan |
| --- | --- | --- |
| Primary | CTA utama | `--accent-primary`, teks `--text-on-accent`, border fungsional bila diperlukan |
| Secondary | Aksi pendukung | `--bg-card`, `--text-primary`, `--border-functional` |
| Ghost | Tautan dan navigasi ringan | Transparan, `--text-link`, pembeda nonwarna sesuai konteks |
| IconButton | Menu, kembali, tautan eksternal, kontrol ringkas | Surface navy, ikon yang jelas, nama aksesibel |

| Properti | Nilai acuan |
| --- | --- |
| Tinggi tombol | Minimal 44px; CTA besar minimal 52px |
| Padding horizontal | 16–24px |
| Radius | Full/pill untuk tombol teks; IconButton dapat memakai radius medium |
| Tipografi | Inter 600, 14px |
| Focus-visible | Ring 2px `#BFDBFE` dengan offset 2px; tidak terpotong |
| Ikon | 18–20px |
| Area sentuh | Target desain minimal 44 × 44px untuk kontrol mandiri |

State primary mengikuti [Color System v1.4](panduan_color_system.md): default #0356C5, hover #2563EB, active #0848A8, focus-visible #BFDBFE, disabled #10233D dengan teks #64748B. Loading menampilkan label status dan indikator bila perlu; blokir pengiriman ganda selama proses. Fokus keyboard tidak boleh bergantung pada animasi, hover atau warna saja. Gunakan elemen link untuk navigasi dan button untuk aksi. Kontrol tanpa tujuan nyata tidak boleh menjadi tautan palsu; sembunyikan atau nyatakan tidak tersedia. Ukuran acuan adalah minimum, bukan tinggi tetap; kontrol dapat membesar saat teks diperbesar. Uji batas terhadap permukaan nyata; border dekoratif tidak menggantikan border fungsional.

## Card system

| Varian | Radius | Surface | Peran |
| --- | --- | --- | --- |
| ProjectCard | 20px | `--bg-card` | Screenshot, nama proyek, ringkasan, tautan detail jika tersedia |
| SkillCard | 16px | `--bg-card` | Kategori keahlian terkonfirmasi dan tag |
| EditorialCard | 24px | Navy solid atau transparan | Narasi profil, konten editorial |
| AtmosphericCard | 28px | Midnight gradient | Ilustrasi dan aksen artistik, bukan informasi penting |
| ProjectThumbnail | 8px | `--bg-card-elevated` | Pemilih preview |

Padding mengikuti layout v1.6: 24/20/16px untuk desktop/tablet/mobile. Kartu informatif tidak diberi hover yang mengesankan dapat diklik. Kartu interaktif mengikuti spesifikasi awal: naik maksimal 4px dan perubahan border sekitar 250ms jika preferensi motion mengizinkan; motion detail mengikuti panduan v1.8. Jangan menutupi focus ring dengan overflow dekoratif. Hindari nesting kontrol interaktif, dan jangan menjadikan screenshot seluruhnya tautan jika menimbulkan konflik dengan tombol lain.

## Navigation system

Floating capsule pada desktop; nama personal, Beranda, Tentang, Keahlian, Karya, Kontak. Surface gelap dan border lembut, glass opsional jika kontras terjaga. Menu mobile ringkas, dapat dibuka dan ditutup dengan kontrol bernama, keyboard dan Escape; fokus kembali ke pemicu ketika menu overlay ditutup. Bila menu memakai dialog modal, terapkan manajemen fokus yang sesuai. Indikator aktif tidak hanya warna (misalnya teks/garis dan aria-current yang tepat). Navigasi dan fokus tidak tertutup navbar. Label antarmuka bahasa Indonesia; tidak menambahkan tujuan di luar scope.

## Featured project selector

Preview utama mengikuti komposisi 8:4 desktop dari layout v1.6; daftar thumbnail berada di bawah preview pada layar sempit. Thumbnail berupa tombol bernama dengan status pilihan yang dapat dipahami pembaca layar (misalnya aria-pressed untuk pola toggle). Tampilkan penanda pilihan selain warna, dan pertahankan fokus pada pemilih setelah mengganti preview. Rasio preview konsisten, gambar tidak memicu layout shift, tanpa pergantian otomatis secara default. Jumlah preview mengikuti karya nyata; tiga slot hanya placeholder pengembangan. Tidak menggunakan demo, repo, screenshot atau metrik rekaan sebagai fakta. Konten kosong atau belum siap disembunyikan saat publikasi.

## Form system

| Properti | Nilai acuan |
| --- | --- |
| Input | Tinggi minimal 48px |
| Textarea | Tinggi minimal 120px |
| Radius | 12px |
| Tipografi | Inter 400, 16px |
| Background | `--bg-canvas` |
| Border | `--border-functional` |
| Focus | `--focus-ring`, indikator terlihat |
| Error | `--status-error` disertai pesan teks dan indikator yang jelas |
| Success | `--status-success` dan pesan setelah layanan mengonfirmasi pengiriman |

Field Nama, Email, Pesan; label terhubung ke input, bukan hanya placeholder. Status default, focus, invalid, mengirim, berhasil, gagal. Kaitkan pesan error ke field yang relevan dan sampaikan status asinkron secara aksesibel; jangan menghapus isi saat pengiriman gagal. Validasi dan pengiriman harus diuji dengan layanan yang dipilih kemudian. Jangan menyimpan kredensial rahasia pada frontend.

## Decorative components dan iconography

- BrushAccent: teks brush Knewave atau sapuan orisinal sebagai dekorasi, terutama hero; bukan satu-satunya penyampai informasi.
- LunarOrnament: bulan atau lingkaran abstrak bernuansa malam.
- AbstractFluid: bentuk organik dan garis mengalir, tidak mengganggu fokus atau baca.
- JapaneseAccent: aksara Jepang opsional (Yuji Boku), makna terverifikasi; tidak menggantikan label Indonesia.
- AnonymousIllustration: siluet anonim orisinal, bukan foto pemilik dan bukan karakter franchise.
- Lucide Icons sebagai kandidat yang disetujui untuk ikon outline; acuan ukuran 16, 20 dan 24px. Logo teknologi/brand menggunakan aset yang diizinkan. Ikon dekoratif tidak diumumkan oleh pembaca layar; ikon kontrol memiliki nama aksesibel. Jangan mengandalkan ikon atau warna saja untuk pesan penting. Versi dependensi dan aset final ditentukan pada implementasi.

## Arsitektur komponen React

| Kelompok | Komponen acuan |
| --- | --- |
| UI Primitives | Button, IconButton, Card, Input, Textarea, Tag, Alert |
| Layout Components | Container, Section, BentoGrid, SectionHeading, Navbar, Footer |
| Portfolio Components | ProjectCard, ProjectShowcase, ProjectThumbnail, SkillCard, TimelineItem, ContactForm |
| Decorative Components | BrushAccent, LunarOrnament, AbstractFluid, JapaneseAccent, AnonymousIllustration |

Nama dan pemisahan di atas adalah peta tanggung jawab, bukan kewajiban membuat abstraksi yang tidak digunakan. Gunakan token bersama dan pisahkan data dari tampilan. Tambahkan dependensi hanya jika dibutuhkan; dekorasi bisa diganti atau disederhanakan tanpa mengubah fungsi utama. React dan Tailwind CSS tetap menjadi fondasi.

## Aturan CD-01–CD-14

| ID | Aturan |
| --- | --- |
| CD-01 | Menggunakan Cinematic Minimalist Components. |
| CD-02 | Seluruh komponen mengikuti design tokens. |
| CD-03 | Komponen memiliki fungsi dan tanggung jawab yang jelas. |
| CD-04 | Mengutamakan reusable components. |
| CD-05 | Komponen interaktif memiliki state yang jelas. |
| CD-06 | Menghindari glow dan gradient berlebihan. |
| CD-07 | Menggunakan brush hanya sebagai aksen artistik. |
| CD-08 | Mengutamakan area sentuh minimal 44×44px untuk kontrol. |
| CD-09 | Mendukung navigasi keyboard dan focus-visible. |
| CD-10 | Ornamen tidak menghalangi konten dan interaksi. |
| CD-11 | Status tidak disampaikan melalui warna saja. |
| CD-12 | Menghindari komponen dan dependensi yang tidak diperlukan. |
| CD-13 | Mendukung responsivitas dan pembesaran teks. |
| CD-14 | Konten dan karya asli tetap menjadi prioritas. |

## Integrasi Motion & Interaction v1.8

Gunakan 120ms untuk perubahan warna tombol, 250ms untuk hover kartu interaktif dan crossfade preview, 180ms untuk pemilih thumbnail, ikon dan menu mobile, serta 0ms untuk indikator fokus. Preview tidak otomatis berganti; pilihan manual tidak tertunda oleh transisi. Tidak ada gerakan pada kartu informatif yang memberi kesan dapat diklik. Reduced motion mempertahankan state tanpa perpindahan dekoratif. Ikuti [panduan motion](panduan_motion_interaction.md).

## Pemeriksaan implementasi (belum dilakukan)

- Uji seluruh varian tombol dan state termasuk loading, error, disabled, focus-visible serta kontras pada surface solid dan gradien.
- Uji menu mobile, navigasi, preview dengan keyboard/sentuhan, fokus yang tidak hilang, nama kontrol, pengumuman status, dan pembesaran teks 200%.
- Uji validasi formulir, kegagalan layanan, pengiriman ganda dan konfirmasi sukses nyata.
- Periksa area sentuh, reflow, placeholder, aset berizin, dan preferensi pengurangan animasi. Target WCAG 2.2 AA tetap berlaku; belum ada audit website.

Rujukan: [Spesifikasi sistem](spesifikasi_sistem_desain_portofolio.md), [Art Direction](panduan_art_direction.md), [Color System](panduan_color_system.md), [Typography System](panduan_typography_system.md), [Layout & Composition](panduan_layout_composition.md), [Personal Branding](panduan_konten_personal_branding.md), [Panduan visualisasi](prompt_visualisasi_google_flow.md).
