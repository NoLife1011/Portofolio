# Contact Integration v2.7

## Ringkasan praktis

Gunakan Formspree untuk menerima pesan. Validasi input, cegah pengiriman ganda, dan tampilkan status sesuai respons layanan. Verifikasi penerimaan pesan dan email masuk. Simpan rahasia di luar frontend.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan arah

Disetujui pemilik pada 14 Desember 2026. **Managed Contact Integration** dengan Formspree sebagai provider awal, `@formspree/react` sebagai library integrasi yang ditambahkan ketika fitur dibangun. Tetap static-first: tidak membutuhkan database, autentikasi pengunjung atau runtime server React Router. Resend + serverless merupakan alternatif jika kebutuhan/kemampuan provider berubah; pergantian harus dibahas. Design Freeze v2.0 tidak berubah. Tidak ada akun, endpoint, kredensial, email penerima, instalasi atau hasil uji aktual dalam paket ini.

## Alur dan konfigurasi

Pengunjung -> ContactForm -> validasi client -> HTTPS -> Formspree (Workflow validation dan spam protection) -> submission diterima -> notifikasi inbox pemilik. Keberhasilan penerimaan submission tidak membuktikan notifikasi masuk inbox atau dibaca. Uji keduanya secara terpisah. Mulai dari free tier bila memadai; periksa kembali kuota, kebijakan retensi, dan kemampuan paket saat konfigurasi. Workflow validasi tersedia pada semua paket menurut [dokumentasi Workflow](https://help.formspree.io/articles/building-your-form/getting-started-with-workflow/). Jangan mengandalkan asumsi kuota atau penyimpanan data; pantau dashboard dan notifikasi, khususnya batas paket. EmailJS dan Resend tidak diinstal sebagai dependensi tambahan.

```text
app/
  features/contact/
    components/ContactForm.tsx
    contact.service.ts
    contact.validation.ts
    contact.types.ts
  content/contact.ts
  content/messages.ts
  components/ui/Button.tsx
  components/ui/Input.tsx
  components/ui/Textarea.tsx
  components/ui/Alert.tsx
```

UI primitives independen dari provider. Integrasi provider dan normalisasi status di lapisan fitur kontak (service atau hook adapter bila dibutuhkan); `useForm` hanya dipanggil sebagai hook React, bukan dari fungsi biasa. Validasi dapat diuji tanpa jaringan. Gunakan teks UI Indonesia dari messages.ts. Saluran kontak publik terpisah dari payload pengunjung. Hanya tampilkan email/sosial asli yang diizinkan. Pasang `@formspree/react` dan kunci versi melalui lockfile saat implementasi; belum ada instalasi.

`.env.example`:

```env
VITE_FORMSPREE_FORM_ID=
```

Gunakan `import.meta.env.VITE_FORMSPREE_FORM_ID` pada kode client. Form ID adalah identifier publik, bukan rahasia. Jangan pernah menempatkan API key administratif, password email atau token rahasia di variabel VITE_, repository, HTML, atau bundle. Konfigurasi kosong -> unavailable; jangan mengirim ke endpoint contoh. Verifikasi build dan konfigurasi environment production.

## Data, validasi dan status

```ts
export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
export type ContactStatus =
  | "idle" | "invalid" | "submitting" | "success"
  | "error" | "unavailable";
export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;
```

| Field | Validasi client dan aturan server yang perlu dikonfigurasi |
| --- | --- |
| name | Wajib, trim, 2–100 karakter |
| email | Wajib, trim, format email valid, maksimum 254 karakter |
| message | Wajib, trim, 10–3000 karakter, teks biasa |
| attachment | Tidak didukung V1 |

Aturan Workflow harus sesuai nama field. Uji pembatasan di provider dengan request yang melewati client; pastikan batas panjang dan kelengkapan benar-benar ditegakkan atau selesaikan kekurangan sebelum publikasi. Validasi format bukan verifikasi kepemilikan email. Jangan merender pesan sebagai HTML. Tidak perlu mengumpulkan nomor telepon atau alamat.

| Keadaan | Perilaku |
| --- | --- |
| Idle | Label jelas, input dapat digunakan, konfigurasi tersedia |
| Invalid | Pesan field dalam bahasa Indonesia; fokus ke field invalid; `aria-invalid` dan `aria-describedby` |
| Submitting | Lock submit terhadap klik cepat, status mengirim, cegah pengiriman bersamaan |
| Success | Hanya setelah provider mengonfirmasi penerimaan; konfirmasi di UI, reset input setelah berhasil |
| Error | Pertahankan input; bedakan validasi server, rate limit, penolakan dan jaringan; jika status tidak pasti, jangan mengklaim pesan gagal diterima atau melakukan retry otomatis |
| Unavailable | Pengiriman dinonaktifkan bila konfigurasi kosong atau layanan tidak tersedia; tampilkan saluran alternatif yang valid jika ada |

Alur: idle -> validasi -> invalid atau submitting -> success/error -> idle atau retry manual. Jangan menghilangkan input ketika error. Retry manual pada kegagalan yang tidak pasti dapat menduplikasi pesan; jelaskan kepada pengunjung. Penguncian client bukan jaminan exactly-once. Status asinkron diumumkan dengan live region yang sesuai; focus-visible tidak ditunda, target sentuh dan reduced motion mengikuti panduan komponen/motion. Form Nama, Email, Pesan mengikuti desain v2.0; preview sebelumnya hanya simulasi state.

## Security, spam dan privasi

- Gunakan HTTPS; server-side validation melalui Workflow; honeypot `_gotcha` yang tidak mengganggu pengguna atau fokus keyboard; fitur spam provider dan CAPTCHA bila perlu. Uji kombinasi SDK, honeypot dan aturan provider.
- Restriksi domain setelah domain resmi tersedia, jika fitur sesuai paket. Referrer dapat hilang/dipalsukan; restriksi bukan satu-satunya kontrol. Uji preview dan browser dengan kebijakan privasi ketat. Tidak ada kredensial rahasia di client. Jangan menambah CAPTCHA berat tanpa kebutuhan; pastikan alternatif aksesibel.
- Pantau kuota/rate limit, dashboard dan notifikasi. Jika provider menerima submission tetapi tidak mengirim notifikasi (mis. batas paket), status UI tidak menjamin inbox; periksa dashboard. Jangan melakukan retry otomatis dari client.
- Konfigurasi penerima asli terkonfirmasi, subject `Pesan Baru — Portfolio Farrel R P` jika didukung, dan Reply-To melalui field `email` sesuai konfigurasi provider. Autoresponse bukan kebutuhan V1. Uji inbox/spam folder, reply-to dan proses balas tanpa spoofing.
- Data minimal nama, email, pesan untuk menanggapi komunikasi. Tidak menyimpan isi pesan ke localStorage, analytics, console atau repository. Tidak mengirim payload ke telemetry. Provider dapat menyimpan/memproses data; jangan mengklaim tidak ada penyimpanan eksternal. Tentukan kebijakan retensi, akses, penghapusan, pemroses eksternal, dan pemberitahuan privasi sebelum publikasi; akses dashboard untuk rentang waktu tertentu bukan bukti penghapusan data. Gunakan pemberitahuan dekat form dan saluran kontak yang telah dikonfirmasi. Jangan menyertakan data rahasia dalam pesan.

## QA template (belum dilaksanakan)

1. Input kosong, format email dan batas panjang/whitespace pada client dan server.
2. Submission valid melalui HTTPS pada deployment uji.
3. Notifikasi benar-benar diterima dan dapat dibalas dengan Reply-To tepat.
4. Pencegahan double submission, sukses/reset, kegagalan menjaga isi input, offline/timeout dan rate limit.
5. Spam protection, konfigurasi domain dan CAPTCHA (jika aktif) tanpa menghalangi pengguna sah.
6. Keyboard, label, error announcement, focus, reduced motion, dan responsivitas.
7. Konfigurasi kosong, fallback kontak, tidak ada secret atau payload pengunjung di bundle/log.
8. Pemberitahuan privasi, akses data, retensi dan izin publikasi saluran kontak diperiksa.

Checklist interaktif terdahulu diisi sebagai template/rencana, bukan laporan hasil pengujian. Pengujian unit/component/e2e memakai mock/provider adapter untuk jalur biasa; lakukan uji nyata terpisah dengan akun dan data uji yang diizinkan, bukan spam atau pengiriman berulang di CI. Belum ada bukti tes aktual.

## CI-01–CI-14

| ID | Aturan |
| --- | --- |
| CI-01 | Menggunakan Managed Contact Integration. |
| CI-02 | Formspree menjadi provider awal. |
| CI-03 | Mempertahankan static-first architecture. |
| CI-04 | Memisahkan UI, validasi, dan integrasi provider. |
| CI-05 | Melakukan validasi client dan server. |
| CI-06 | Tidak menyimpan kredensial rahasia pada frontend. |
| CI-07 | Menggunakan spam protection. |
| CI-08 | Mencegah pengiriman ganda. |
| CI-09 | Menyediakan status loading, success, dan error. |
| CI-10 | Tidak menampilkan keberhasilan palsu. |
| CI-11 | Meminimalkan pengumpulan data pribadi. |
| CI-12 | Mendukung keyboard dan aksesibilitas formulir. |
| CI-13 | Menguji pengiriman sebelum publikasi. |
| CI-14 | Mematuhi Design Freeze v2.0. |

## Acuan dan pekerjaan terbuka

[Technology Stack v2.1](panduan_technology_stack.md), [Project Architecture v2.2](panduan_project_architecture.md), [Data & Content Architecture v2.4](panduan_data_content_architecture.md), [Component Design](panduan_component_design.md), [Design System Implementation v2.5](panduan_design_system_implementation.md). Referensi provider: [Formspree React](https://formspree.io/react/), [Formspree Docs](https://help.formspree.io/), [Vite environment variables](https://vite.dev/guide/env-and-mode). Form ID, email penerima, tautan alternatif, paket aktual, privacy notice, retensi, spam configuration, integrasi dan verifikasi inbox belum selesai. [SEO & Performance v2.8](panduan_seo_performance.md) disetujui; resource pihak ketiga yang dimuat awal dihitung dalam budget. [Testing Strategy v2.9](panduan_testing_strategy.md) disetujui: mock test terpisah dari live provider/inbox test; belum ada hasil aktual. [Deployment Strategy v3.0](panduan_deployment_strategy.md) disetujui. Gunakan form uji di preview dan form resmi di production; rollback hosting tidak otomatis mengubah konfigurasi Formspree. Domain, akun, dan pengujian aktual masih diperlukan.
