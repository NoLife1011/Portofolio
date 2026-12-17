# Asset Registry — template v2.6

## Ringkasan praktis

Catat setiap aset yang digunakan, sumbernya, izin atau lisensinya, dan status verifikasinya. Aset publik harus memiliki izin yang jelas.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

Mengikuti [Asset Management v2.6](panduan_asset_management.md) dan [Design Freeze v2.0](panduan_design_finalization.md). Ini inventaris kebutuhan, bukan daftar file yang tersedia atau izin yang sudah diberikan. Isi satu baris untuk setiap file final/varian; aset privat tidak dicatat dengan informasi rahasia dalam repository publik.

| ID kebutuhan | Aset | Prioritas | Status | Sumber/pembuat | Lisensi/izin dan atribusi | Path produksi | Dimensi/weight | KB aktual |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ART-01 | Anonymous Character / hero desktop | Tinggi | Belum final | — | Belum diverifikasi | — | — | — |
| ART-02 | Hero mobile | Tinggi | Belum final | — | Belum diverifikasi | — | — | — |
| ART-03 | Dry brush | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| ART-04 | Abstract fluid | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| ART-05 | Lunar ornament | Menengah | Belum final | — | Belum diverifikasi | — | — | — |
| FONT-01 | Knewave | Tinggi | Font dipilih | — | Belum diverifikasi | — | 400 | — |
| FONT-02 | Plus Jakarta Sans | Tinggi | Font dipilih | — | Belum diverifikasi | — | 600–800 | — |
| FONT-03 | Inter | Tinggi | Font dipilih | — | Belum diverifikasi | — | 400–600 | — |
| FONT-04 | Yuji Boku | Opsional | Font dipilih | — | Belum diverifikasi | — | 400 | — |
| PROFILE-01 | Foto profil | Menengah | Menunggu data | — | Belum diverifikasi | — | — | — |
| PROJECT-01 | Thumbnail (per karya) | Tinggi | Menunggu data | — | Belum diverifikasi | — | — | — |
| PROJECT-02 | Screenshot (per karya/varian) | Tinggi | Menunggu data | — | Belum diverifikasi | — | — | — |
| UI-01 | Favicon | Tinggi | Belum dibuat | — | Belum diverifikasi | — | — | — |
| UI-02 | Open Graph image | Menengah | Belum dibuat | — | Belum diverifikasi | — | — | — |

Sebelum status siap publikasi: konfirmasi sumber, izin, privasi, keaslian, kualitas, alt text jika relevan, ukuran, path valid, dan hasil pengujian. Untuk pengukuran payload awal, catat viewport, DPR, kondisi cache/jaringan, tanggal, jumlah byte gambar/font aktual dan pengecualian. Tidak ada ukuran aktual atau izin yang direka.

## Dekorasi CSS Tahap 4

HeroSection.tsx dan app/styles/home.css memuat komposisi bulan, siluet anonim, serta aksen brush yang dibuat dari bentuk CSS dalam sesi implementasi ini. Sumbernya adalah kode lokal tanpa gambar pihak ketiga. Dekorasi tidak menggambarkan pemilik dan disembunyikan dari pembaca layar. Komposisi ini masih menunggu review visual. Preview berbentuk jendela di DevelopmentSections.tsx adalah ilustrasi placeholder yang dihapus dari build statis.
