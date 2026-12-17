# Routing System v2.3

## Ringkasan praktis

Gunakan React Router v7 Framework Mode. Beranda memakai anchor dan studi kasus memakai /karya/:slug. Daftarkan URL karya publik untuk pre-render dan uji akses langsung, refresh, serta HTTP 404.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan tujuan

Disetujui pemilik bersamaan dengan Project Architecture v2.2 pada 14 Desember 2026. Hybrid Single Page & Case Study Routing: beranda berisi section yang dapat dituju melalui anchor; studi kasus berada pada halaman tersendiri. Mengikuti [Technology Stack](panduan_technology_stack.md), [Project Architecture](panduan_project_architecture.md) dan [Design Freeze](panduan_design_finalization.md). Scope V1 tidak bertambah.

## Struktur URL

| URL | Fungsi |
| --- | --- |
| `/` | Beranda |
| `/#beranda` | Hero |
| `/#tentang` | Profil |
| `/#keahlian` | Keahlian |
| `/#karya` | Galeri karya |
| `/#kontak` | Kontak |
| `/karya/:slug` | Detail/studi kasus |
| `*` | Halaman tidak ditemukan |

Karya Unggulan dan Perjalanan tetap di beranda tanpa menu tambahan. Jika section publik disembunyikan karena tidak memiliki data, jangan tampilkan tautan yang tidak memiliki target. Domain belum dipilih. Hash section bukan rute HTML tersendiri dan tidak masuk sitemap.

## Route configuration

Contoh rancangan `app/routes.ts` (belum dieksekusi):

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("karya/:slug", "routes/project-detail.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
```

`app/root.tsx` menjadi root layout. Tidak perlu BrowserRouter tambahan. Slug unik dan stabil, lowercase, tanda hubung, tanpa spasi; perubahan URL publik perlu redirect sesuai hosting. Slug contoh tidak mewakili karya asli. Parameter yang tidak cocok dengan karya publik harus ditangani sebagai Not Found, termasuk slug salah yang tetap cocok dengan pola dynamic route.

## Static pre-rendering

`react-router.config.ts` rancangan awal:

```ts
import type { Config } from "@react-router/dev/config";
import { publishedProjects } from "./app/content/projects";

export default {
  ssr: false,
  prerender: [
    "/",
    ...publishedProjects.map((project) => `/karya/${project.slug}`),
  ],
} satisfies Config;
```

Daftar `publishedProjects` mengikuti [Data & Content Architecture v2.4](panduan_data_content_architecture.md); harus memuat hanya karya asli yang disetujui untuk publikasi. Build menghasilkan HTML dan data navigasi untuk rute konkret, termasuk slug dinamis yang didaftarkan. Jangan mengandalkan `prerender: true` untuk menebak semua slug. Pastikan data dan file yang diimpor aman di lingkungan build (tidak mengakses DOM saat evaluasi modul). Gunakan loader hanya sesuai batasan static pre-rendering, tanpa runtime server actions; form mengirim ke endpoint terpisah. Perubahan konten perlu rebuild/deploy. Draft privat tidak masuk bundle, public/ atau repository publik.

## Navigasi dan scroll

| Interaksi | Perilaku |
| --- | --- |
| Menu / Lihat Karya / Hubungi Saya | Menuju anchor section yang benar, termasuk dari studi kasus |
| Section terlihat | Intersection Observer untuk indikator aktif |
| Project Card / detail | Link menuju `/karya/:slug` valid; halaman detail dimulai dari atas |
| Kembali ke Karya | Link eksplisit `/#karya`, bukan hanya history.back() |
| Back/Forward | Pulihkan posisi scroll yang sesuai |
| Reduced motion | Navigasi langsung tanpa smooth scroll/dekorasi gerak |
| Thumbnail | Mengganti preview lokal, tidak mengganti URL dan tidak autoplay |

Gunakan ScrollRestoration dari React Router, `scroll-margin-top` sesuai tinggi navbar, serta penanganan anchor setelah halaman tersedia. Uji konflik pemulihan scroll dengan hash, akses langsung, reload, dan navigasi keyboard. Fokus harus logis ketika halaman berubah dan menu mobile ditutup; indikator aktif tidak hanya memakai warna. Transisi dekoratif ringan 180–250ms bersifat nonblocking, tanpa preloader, sesuai Motion & Interaction v1.8. Pengguna tidak perlu menunggu animasi.

## 404 dan error

Konsep visual Silent Midnight: pesan Indonesia “Halaman tidak ditemukan”, aksen 404/dekorasi subtil dan link kembali ke beranda. Catch-all menangani rute tak dikenal di navigasi client; detail route juga menangani slug yang tidak valid. Pada akses langsung, static hosting harus mengembalikan HTTP 404 untuk URL yang tidak ada (termasuk slug), bukan fallback SPA 200 untuk semua path. Siapkan dokumen error statis dan aturan hosting sesuai [Deployment Strategy v3.0](panduan_deployment_strategy.md): `404.html`, `not_found_handling: "404-page"`, `html_handling: "drop-trailing-slash"`, tanpa mengasumsikan catch-all React menghasilkan status HTTP sendiri. Uji status HTTP, dokumen error, back/forward dan link kembali. Cloudflare Workers Static Assets telah dipilih; konfigurasi aktual belum diuji; contoh konfigurasi di atas hanya mencakup rute publik valid, belum mencakup artefak 404 khusus.

## SEO

Judul, deskripsi, canonical dan Open Graph unik untuk beranda serta karya publik; sitemap memakai URL konkret yang valid; hash dan error page tidak ditargetkan untuk indexing. Detail implementasi mengikuti [SEO & Performance v2.8](panduan_seo_performance.md). Jangan membuat metadata atau route untuk karya rekaan/draft.

## RS-01–RS-14

| ID | Aturan |
| --- | --- |
| RS-01 | Menggunakan React Router Framework Mode. |
| RS-02 | Menggunakan Hybrid Single Page & Case Study Routing. |
| RS-03 | URL publik menggunakan bahasa Indonesia. |
| RS-04 | Setiap karya memiliki slug unik. |
| RS-05 | Setiap studi kasus publik menggunakan static pre-rendering. |
| RS-06 | Mendukung direct URL dan refresh halaman. |
| RS-07 | Mendukung browser Back dan Forward. |
| RS-08 | Menggunakan scroll restoration. |
| RS-09 | Memiliki indikator navigasi aktif. |
| RS-10 | Menghormati reduced motion dan fokus keyboard. |
| RS-11 | Menangani URL dan slug tidak valid. |
| RS-12 | Tidak memublikasikan route untuk karya fiktif atau draft. |
| RS-13 | Menghindari route tambahan di luar scope V1. |
| RS-14 | Mematuhi Design Freeze v2.0. |

Belum diuji melalui instalasi, build, browser, atau hosting. Referensi: [React Router v7 routing](https://reactrouter.com/7.13.1/start/framework/routing), [pre-rendering](https://reactrouter.com/7.13.1/how-to/pre-rendering), [ScrollRestoration](https://reactrouter.com/7.13.1/api/components/ScrollRestoration). Versi referensi bukan penetapan versi patch.
