# Design System Implementation v2.5 — Token-driven Styling Architecture

## Ringkasan praktis

app/styles/tokens.css menjadi sumber nilai desain. Hubungkan token ke Tailwind v4 melalui CSS-first. Gunakan varian komponen bertipe, styling responsif, fokus terlihat, dan reduced motion.

Detail aturan, nilai, contoh, dan kriteria pemeriksaan tersedia pada bagian berikut. Status pelaksanaan terbaru dicatat di [laporan M01](../M01_STATUS.md).

## Status dan batasan

Disetujui pemilik. Design Freeze v2.0 tetap berlaku; dokumen ini menerjemahkan keputusan visual menjadi spesifikasi teknis, bukan mengubah palet, font, layout, atau motion. Contoh kode belum dijalankan. React Router Framework Mode, Vite, TypeScript strict dan Tailwind CSS v4 mengikuti [Technology Stack](panduan_technology_stack.md). Struktur mengikuti [Project Architecture](panduan_project_architecture.md).

## Sumber acuan

- [Color System v1.4](panduan_color_system.md): semua nilai warna, state, gradien dan status.
- [Typography v1.5](panduan_typography_system.md): font, hierarki, weight, line height dan tracking.
- [Layout v1.6](panduan_layout_composition.md): breakpoint, grid, spacing dan shape.
- [Component Design v1.7](panduan_component_design.md): komponen, ukuran minimum, radius dan state.
- [Motion v1.8](panduan_motion_interaction.md): timing, easing, reduced motion dan gerak dekoratif.
- [Visual Mockup v1.9](panduan_visual_mockup.md): Silent Midnight, ilustrasi subtil, brush dan negative space.
- [Design Finalization v2.0](panduan_design_finalization.md): aturan perubahan dan kriteria penerimaan.

## Struktur stylesheet

```text
app/styles/
  index.css    # Entry stylesheet, integrasi Tailwind
  tokens.css   # Satu sumber nilai styling dan pemetaan utility
  fonts.css    # @font-face dan fallback
  base.css     # HTML dasar, tipografi, focus-visible
  motion.css   # Keyframes, hover, reduced motion
```

Plugin `@tailwindcss/vite` terintegrasi dengan plugin React Router pada konfigurasi Vite; import stylesheet satu kali melalui `app/root.tsx`. Tidak menambah framework komponen, CSS-in-JS atau library variant baru. Contoh `index.css`:

```css
@import "tailwindcss" source("..");
@import "./tokens.css";
@import "./fonts.css";
@import "./base.css";
@import "./motion.css";
```

## Token warna

Salinan nilai normatif di bawah berasal dari Color System v1.4. Alias dengan nilai sama dapat merujuk pada token dasar agar tidak terjadi duplikasi; nilai efektif tidak berubah. `--border-subtle` dekoratif berupa rgba, bukan pengganti batas fungsional. Gunakan token putih `--text-on-accent` untuk CTA.

```css
:root {
  --bg-canvas: #02060E;
  --bg-card: #081322;
  --bg-card-elevated: #10233D;
  --bg-pill: var(--bg-card-elevated);
  --bg-accent: var(--accent-primary);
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
  --accent-soft: var(--text-link);
  --focus-ring: #BFDBFE;
  --border-functional: #52749A;
  --border-subtle: rgba(147, 197, 253, 0.14);
  --border-active: var(--border-functional);
  --bg-disabled: var(--bg-card-elevated);
  --status-success: #86EFAC;
  --bg-success: #10291F;
  --status-warning: #FCD34D;
  --bg-warning: #2C2515;
  --status-error: #FCA5A5;
  --bg-error: #301C24;
  --status-info: var(--text-link);
  --bg-info: var(--bg-card-elevated);
  --gradient-midnight: linear-gradient(135deg, #02060E 0%, #0356C5 100%);
  --gradient-glow: radial-gradient(ellipse at 70% 30%, #0356C5 0%, #10233D 50%, #02060E 100%);
  --gradient-surface: linear-gradient(180deg, #10233D 0%, #081322 100%);
  --gradient-lunar: linear-gradient(135deg, #93C5FD 0%, #0356C5 50%, #02060E 100%);
}

@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-card);
  --color-elevated: var(--bg-card-elevated);
  --color-primary: var(--accent-primary);
  --color-primary-hover: var(--accent-hover);
  --color-primary-active: var(--accent-active);
  --color-content: var(--text-primary);
  --color-secondary: var(--text-secondary);
  --color-muted: var(--text-muted);
  --color-link: var(--text-link);
  --color-on-accent: var(--text-on-accent);
  --color-disabled: var(--text-disabled);
  --color-disabled-surface: var(--bg-disabled);
  --color-functional: var(--border-functional);
  --color-subtle: var(--border-subtle);
  --color-focus: var(--focus-ring);
  --color-electric: var(--accent-electric);
  --color-azure: var(--accent-azure);
  --color-success: var(--status-success);
  --color-success-surface: var(--bg-success);
  --color-warning: var(--status-warning);
  --color-warning-surface: var(--bg-warning);
  --color-error: var(--status-error);
  --color-error-surface: var(--bg-error);
  --color-info: var(--status-info);
  --color-info-surface: var(--bg-info);
}
```

Nama utility merupakan pemetaan teknis, bukan perubahan nilai warna. Gunakan `bg-canvas`, `bg-surface`, `bg-elevated`, `bg-primary`, `text-content`, `text-secondary`, `text-muted`, `text-link`, `border-functional`, dan `outline-focus`. Gradien dapat dipakai via `background-image: var(--gradient-midnight)` dan token lainnya. Nilai alias warna status hanya dipakai untuk status.

## Tipografi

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

@theme inline {
  --font-brush: var(--font-expressive);
  --font-heading: var(--font-display);
  --font-copy: var(--font-body);
  --font-cultural: var(--font-japanese);
}
```

| Elemen | Mobile | Desktop | Weight |
| --- | ---: | ---: | ---: |
| Artistic | 40–56px | 80–112px | 400 |
| Hero | 34px | 52px | 700 |
| Page title | 28px | 40px | 700 |
| Section heading | 24px | 32px | 700 |
| Card heading | 18px | 20px | 600 |
| Body | 16px | 16px | 400 |
| Navigation | 16px | 14px | 500 |
| Button | 14px | 14px | 600 |
| Caption | 12px | 12px | 400 |
| Tag | 12px | 12px | 500 |
| Input | 16px | 16px | 400 |
| Japanese accent (opsional) | 20–32px | 32–64px | 400 |

Ukuran acuan root 16px; gunakan rem dan clamp yang disesuaikan dengan rentang masing-masing breakpoint. Contoh clamp dari v1.5 adalah titik awal, bukan pengganti batas mobile/desktop. Ukuran artistic display tetap mengikuti komposisi Silent Midnight, tidak mendominasi heading. Line height/spacing mengikuti v1.5: brush 1.10; hero 1.15 dan -0.035em; section 1.25 dan -0.025em; card 1.35 dan -0.015em; body 1.65; button 1.40; editorial 1.50 dan +0.10em; Japanese 1.50. Host sendiri WOFF2 jika lisensi dan aset memungkinkan; detail pada [Asset Management v2.6](panduan_asset_management.md) yang telah disetujui. Jangan pakai brush untuk informasi penting secara tunggal.

## Grid, spacing, dan radius

| Parameter | Mobile | Tablet | Desktop |
| --- | ---: | ---: | ---: |
| Breakpoint acuan | <768px | 768–1023px | >=1024px |
| Kolom | 4 | 8 | 12 |
| Gap | 16px | 20px | 24px |
| Padding luar per sisi | 20px | 32px | 48px |
| Section spacing | 56px | 72px | 96px |
| Card padding | 16px | 20px | 24px |

Gunakan md 48rem, lg 64rem (acuan ukuran default 16px); layout harus tetap reflow saat preferensi ukuran teks berubah. Skala spacing berbasis 4px pada root 16px; max-width 1280px pada area grid di dalam padding. Contoh:

```tsx
import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="px-5 md:px-8 lg:px-12">
      <div className="mx-auto w-full max-w-[1280px]">
        {children}
      </div>
    </div>
  );
}
```

```tsx
<div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-5 lg:grid-cols-12 lg:gap-6">
  <div className="col-span-4 min-w-0 lg:col-span-7">{/* Konten */}</div>
  <div className="col-span-4 min-w-0 lg:col-span-5">{/* Visual */}</div>
</div>
```

Tablet dapat ditumpuk jika perlu; urutan DOM teks/CTA dahulu. Gunakan jarak section acuan `py-14 md:py-18 lg:py-24` jika padding simetris memang dikehendaki, atau gap antarseksi ekuivalen tanpa menggandakan jarak. Spacing tidak boleh memotong teks.

```css
@theme {
  --radius-thumbnail: 0.5rem;
  --radius-input: 0.75rem;
  --radius-skill: 1rem;
  --radius-project: 1.25rem;
  --radius-editorial: 1.5rem;
  --radius-atmospheric: 1.75rem;
}
```

Gunakan `rounded-full` untuk pill, radius 0 untuk garis editorial. Target kontrol mandiri minimal 44×44px, CTA besar minimal 52px, input minimal 48px, textarea minimal 120px. Tinggi minimum bukan tinggi tetap.

## Typed Component Variants

Contoh class mapping statis, bukan komponen lengkap:

```tsx
type ButtonVariant = "primary" | "secondary" | "ghost";
const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-accent border-functional hover:bg-primary-hover active:bg-primary-active",
  secondary: "bg-surface text-content border-functional hover:bg-elevated",
  ghost: "bg-transparent text-link border-transparent hover:underline",
};
```

Komponen Button untuk aksi, Link/anchor untuk navigasi seperti Lihat Karya; berbagi styling tanpa mengubah semantik. IconButton punya nama aksesibel. Gunakan class lengkap, bukan interpolasi fragmen seperti `bg-${color}`. Gabungkan class dasar untuk ukuran, radius, border, font, state fokus, disabled dan loading; pastikan disabled tidak menerima aksi dan hover tidak membuatnya tampak aktif. Status loading dan error diumumkan sesuai fungsi. Border dan focus ring tidak terpotong. Tidak menambah dependency variant tanpa kebutuhan.

## Motion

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

Tambahkan keyframes khusus di `motion.css`. Contoh lift kartu hanya untuk kontrol yang interaktif:

```css
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .interactive-card {
    transition: transform var(--motion-normal) var(--ease-standard);
  }
  .interactive-card:hover {
    transform: translateY(calc(-1 * var(--motion-card-lift)));
  }
}
```

Timing 0/120/180/250/400/600ms, easing, hero sampai 850ms, ambient default maksimal 4 detik, parallax maksimal 12px opsional desktop tetap mengikuti v1.8. Jangan menunda informasi atau CTA. Hover/focus tanpa gerak tetap memiliki perubahan visual. Hilangkan perpindahan, parallax, reveal dan gerakan dekoratif pada reduced motion; pertahankan fungsi. Untuk deklarasi durasi/easing lain, rujuk token di atas, hindari duplikasi.

## Base CSS dan aksesibilitas

```css
@layer base {
  html { color-scheme: dark; }
  body {
    background: var(--bg-canvas);
    color: var(--text-primary);
    font-family: var(--font-body);
    line-height: 1.65;
  }
  :focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
  }
}
```

Uji pasangan warna solid berdasarkan panduan warna (misalnya primary text 18.52:1, secondary 7.27:1, CTA putih 6.69:1, muted pada elevated 5.10:1). Uji kontras komposit, batas, fokus dan state aktual; target WCAG 2.2 AA bukan sertifikasi. Pastikan font fallback, zoom 200%, reflow, label, status, keyboard, dan reduced motion. Tidak mengunci ukuran root terhadap preferensi pengguna.

## DSI-01–DSI-14

| ID | Aturan |
| --- | --- |
| DSI-01 | Menggunakan Token-driven Styling Architecture. |
| DSI-02 | Mempertahankan Design Freeze v2.0. |
| DSI-03 | `tokens.css` menjadi sumber nilai design tokens. |
| DSI-04 | Menggunakan Tailwind CSS v4 dengan pendekatan CSS-first. |
| DSI-05 | Menghindari duplikasi nilai HEX dan token. |
| DSI-06 | Menggunakan semantic utility classes. |
| DSI-07 | Menggunakan mobile-first responsive design. |
| DSI-08 | Mempertahankan sistem grid 12–8–4. |
| DSI-09 | Menggunakan typed component variants. |
| DSI-10 | Menghindari class Tailwind yang dibentuk dari potongan string dinamis. |
| DSI-11 | Mempertahankan Midnight Flow Motion. |
| DSI-12 | Mendukung focus-visible dan reduced motion. |
| DSI-13 | Menghindari dependensi styling yang tidak diperlukan. |
| DSI-14 | Memverifikasi hasil styling melalui browser dan production build. |

## Status dan tahap berikutnya

Spesifikasi disetujui, belum diimplementasikan. Tidak ada file CSS atau font aktual yang dibuat dalam paket Markdown. Verifikasi plugin Vite, pemetaan utility, semua token, font, dan komponen saat inisialisasi. [Asset Management v2.6](panduan_asset_management.md) disetujui; format, budget, lisensi dan pipeline menjadi acuan teknis. Pengujian aset dan font aktual belum dilakukan. [Contact Integration v2.7](panduan_contact_integration.md) disetujui; [SEO & Performance v2.8](panduan_seo_performance.md) disetujui; budget CSS 40 KB dan total 900 KB, tanpa mengubah token. Tahap berikutnya Testing Strategy v2.9.

Referensi teknis: [Tailwind theme variables](https://tailwindcss.com/docs/theme), [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files), [Tailwind React Router integration](https://tailwindcss.com/docs/installation/framework-guides/react-router).
