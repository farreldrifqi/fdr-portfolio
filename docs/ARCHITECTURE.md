# Arsitektur Teknis — Website Portofolio Farrel Danendra (FDR)

Dokumen ini menjelaskan struktur kode, lapisan dependensi, kontrak tipe data, arsitektur bilingual, pola *Spotlight → Carousel*, kontrak serverless email, serta aturan gerak & deploy.

| Atribut | Detail |
| :--- | :--- |
| **Dokumen Terkait** | [PRD.md](PRD.md) · [DESIGN.md](DESIGN.md) · [WBS.md](WBS.md) · [CONTENT.md](CONTENT.md) |
| **Stack Utama** | Vite 8 · React 19 · TypeScript (`strict`) · React Router v7 · Tailwind CSS v4 (`@theme`) · Radix UI + CVA · `lucide-react` · `motion` · Lenis · Fontsource |
| **Serverless & Hosting** | Vercel (Static CDN + 1 Serverless Function `/api/contact.ts`) + Resend Email API |

---

## 1. Gambaran Besar Sistem

Aplikasi berupa **Static React SPA** tanpa database, ditambah **1 Serverless Function** dalam repo yang sama khusus untuk pengiriman email dari form kontak.

```text
Browser (Pengunjung: Recruiter / Klien)
  │
  ├── Static Assets (Vercel Edge CDN)
  │     └─ React SPA (Vite 8)
  │          ├─ pages/            Halaman rute (Home, CaseStudy, NotFound)
  │          ├─ components/       Section & komponen domain + ui/ (shadcn/Radix)
  │          ├─ i18n/             LanguageProvider + kamus ID / EN (type-safe)
  │          ├─ data/             Data murni proyek, profil, kapabilitas (no UI)
  │          ├─ hooks/            useScrollReveal, useCopyToClipboard, dll.
  │          └─ lib/              contact.ts (fetch /api/contact), scroll.ts (Lenis), utils.ts
  │
  └── POST /api/contact  (Hanya saat submit form kontak)
        └─ Vercel Serverless Function (api/contact.ts)
             ├─ Validasi payload + Honeypot check + Rate limit ringan
             └─ Resend API (menggunakan RESEND_API_KEY di env server) ──► Inbox Email Farrel
```

---

## 2. Struktur Folder & Aturan Arah Dependensi

```text
d:\Portofolio\
├── AGENTS.md                   # Aturan kerja & guardrails anti-ngelantur
├── api/
│   └── contact.ts              # Vercel Serverless Function (POST /api/contact)
├── docs/
│   ├── PRD.md                  # Kebutuhan produk, acceptance criteria, non-goals
│   ├── DESIGN.md               # Sistem desain, token warna, tipografi, layout
│   ├── ARCHITECTURE.md         # Dokumen ini
│   ├── WBS.md                  # Paket kerja bertahap v1 & v2
│   └── CONTENT.md              # Fakta asli & aset teks (mencegah data fiktif)
├── public/
│   ├── favicon.svg             # Monogram FDR.
│   ├── og-image.png            # Preview share link 1200×630
│   ├── robots.txt
│   └── images/
│       ├── portrait/           # Foto profil editorial (placeholder dulu → foto asli)
│       └── projects/
│           └── javara/         # Screenshot desktop & mobile WebP
├── src/
│   ├── App.tsx                 # Definisi rute & provider global
│   ├── main.tsx                # Entry point React
│   ├── index.css               # @import tailwind, fontsource, @theme tokens, keyframes
│   ├── pages/
│   │   ├── HomePage.tsx        # Beranda satu halaman gulir
│   │   ├── CaseStudyPage.tsx   # Detail proyek dinamis (/work/:slug)
│   │   └── NotFoundPage.tsx    # Halaman 404
│   ├── components/
│   │   ├── ui/                 # Komponen dasar bergaya shadcn (Button, Badge, AuroraFlow WebGL2, ParticleTypography)
│   │   ├── motion/             # Primitif gerak (MaskedText, TiltCard3D, Magnetic, ProfileCard)
│   │   ├── layout/             # Layout, Navbar (scroll-spy + progress), CommandPalette (Ctrl+K), Footer, PageTransition
│   │   ├── sections/           # HeroSection, ManifestoSection, ProjectsSection, CapabilitiesSection, CapabilitySpecimen, ContactSection
│   │   └── projects/           # ProjectSpotlight (v1), NextUpStrip (v1), [v2: ProjectCarousel]
│   ├── data/
│   │   ├── profile.ts          # Identitas, status, email, tautan sosial, CV
│   │   ├── projects.ts         # Daftar proyek (data murni, dimulai dari Javara Events)
│   │   └── capabilities.ts     # 4 kapabilitas + daftar tools
│   ├── i18n/
│   │   ├── LanguageContext.tsx # Provider state bahasa + localStorage + html[lang]
│   │   ├── en.ts               # Kamus teks UI Inggris (sumber bentuk tipe CopySchema)
│   │   └── id.ts               # Kamus teks UI Indonesia (wajib memenuhi CopySchema)
│   ├── hooks/
│   │   ├── useCopyEmail.ts     # Utilitas salin clipboard + state tersalin
│   │   └── useReducedMotion.ts # Deteksi prefers-reduced-motion
│   └── lib/
│       ├── types.ts            # Kontrak tipe domain & API bersama
│       ├── contact.ts          # Pemanggil POST /api/contact + mode mock lokal
│       ├── scroll.ts           # Wrapper Lenis & scrollToTarget()
│       └── utils.ts            # cn() (clsx + tailwind-merge), helper jeda stagger
├── .env.example
├── vercel.json
├── vite.config.ts
└── package.json
```

### Aturan Arah Dependensi (Wajib Dipatuhi)

| Lapisan | Boleh Mengimpor | Dilarang Mengimpor |
| :--- | :--- | :--- |
| `src/pages/` | `components/`, `i18n/`, `data/`, `hooks/`, `lib/` | `fetch` langsung untuk kontak (wajib lewat `lib/contact.ts`) |
| `src/components/sections/` | `components/ui/`, `components/projects/`, `i18n/`, `data/`, `hooks/`, `lib/` | `pages/` |
| `src/components/ui/` | `lib/utils.ts`, Radix UI, CVA, `lucide-react` | `data/`, `i18n/`, `pages/` (harus bebas logika domain) |
| `src/data/` | `lib/types.ts` saja | Komponen React atau file `lib/` ber-side-effect |
| `src/lib/` | `lib/types.ts`, library utilitas (`lenis`, `clsx`) | `components/`, `pages/` |
| `api/contact.ts` | Modul standar Node/Web API & `resend` | File apa pun dari `src/components/` |

---

## 3. Kontrak Tipe Data (`src/lib/types.ts`)

```ts
export type Locale = 'en' | 'id';

/** Wajib diisi kedua bahasa agar TypeScript mencegah teks yang terlewat diterjemahkan. */
export interface LocalizedText {
  en: string;
  id: string;
}

export type ProjectCategory = 'frontend' | 'fullstack' | 'ui-ux';

export interface ProjectHighlight {
  title: LocalizedText;
  description: LocalizedText;
}

export interface Project {
  slug: string;                     // Dipakai untuk rute /work/:slug
  index: string;                    // Contoh: "01"
  featured: boolean;
  title: string;
  subtitle: LocalizedText;
  year: string;
  role: LocalizedText;
  context: LocalizedText;           // Contoh: "Capstone Asah 2026 — Dicoding × GoTo"
  categories: ProjectCategory[];
  summary: LocalizedText;
  techStack: string[];
  links: {
    live?: string;
    repo?: string;
    figma?: string;
  };
  media: {
    desktopCover: string;           // Path di public/images/projects/...
    mobileCover?: string;
    coverAlt: LocalizedText;
    gallery: Array<{
      src: string;
      alt: LocalizedText;
      caption?: LocalizedText;
      variant: 'desktop' | 'mobile';
    }>;
  };
  caseStudy: {
    challenge: LocalizedText;
    designDecisions: LocalizedText;
    engineeringHighlights: ProjectHighlight[];
    outcome: LocalizedText;
  };
}

export interface Capability {
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  proof: LocalizedText;
  tools: string[];
}

export type ContactTopic = 'internship' | 'freelance';

export interface ContactPayload {
  topic: ContactTopic;
  name: string;
  email: string;
  message: string;
  website?: string;                 // Honeypot field (harus selalu kosong oleh user manusia)
}

export interface ContactResponse {
  ok: boolean;
  message: string;
  code?: 'VALIDATION_ERROR' | 'RATE_LIMITED' | 'PROVIDER_ERROR';
}
```

---

## 4. Arsitektur Modular: Spotlight (v1) → Carousel (v2)

Pemisahan dilakukan tepat di `src/components/sections/ProjectsSection.tsx`:

- **`src/data/projects.ts`** hanya mengekspor array `PROJECTS: Project[]`.
- **`ProjectsSection.tsx`** membaca `PROJECTS` dan memutuskan komponen tampilan:
  - **v1 (`PROJECTS.length <= 2`):** Merender `<ProjectSpotlight project={...} />` + `<NextUpStrip />` (jika baru 1 proyek).
  - **v2 (`PROJECTS.length >= 3`):** Cukup ganti blok render ke `<ProjectCarousel projects={PROJECTS} />` (mendukung tombol prev/next, drag desktop, swipe mobile, dan fallback vertikal/statis saat `prefers-reduced-motion`).
- Halaman `/work/:slug` (`CaseStudyPage.tsx`) mencari proyek dengan `PROJECTS.find((p) => p.slug === slug)` — otomatis mendukung berapa pun jumlah proyek tanpa ubah router.

---

## 5. Arsitektur Bilingual (`ID | EN`)

Mengadaptasi pola kamus teks yang sudah teruji di `javara-events-web`:
- **`src/i18n/en.ts`** mendefinisikan objek `enCopy` dan mengekspor tipe `export type CopySchema = typeof enCopy;`.
- **`src/i18n/id.ts`** mendefinisikan `export const idCopy: CopySchema = { ... };` — jika ada 1 key yang kurang atau beda bentuk, `tsc -b` langsung gagal saat typecheck.
- **`LanguageContext.tsx`** menyediakan:
  - `locale: Locale` (`'en' | 'id'`, default `'en'` atau baca `localStorage` kunci `'fdr_locale'`)
  - `setLocale(next: Locale)` + sinkronisasi `document.documentElement.lang`
  - `copy: CopySchema` (teks UI statis)
  - `pick(text: LocalizedText): string` (helper memilih teks dari objek `data/*.ts`)
- **Aturan ketat:** Dilarang menulis `locale === 'en' ? '...' : '...'` di dalam komponen JSX. Semua teks wajib berasal dari `copy` atau `pick()`.

---

## 6. Kontrak Serverless Endpoint (`POST /api/contact`)

### Request
- **Method & Path:** `POST /api/contact`
- **Headers:** `Content-Type: application/json`
- **Body:** `ContactPayload` (`topic`, `name`, `email`, `message`, `website` opsional untuk honeypot)

### Validasi & Proteksi Server (`api/contact.ts`)
1. Hanya menerima metode `POST` (selain itu kembalikan `405`).
2. **Honeypot:** Jika field `website` terisi (bot), langsung kembalikan `200 { ok: true }` diam-diam tanpa memanggil Resend.
3. **Validasi field:**
   - `topic` ∈ `['internship', 'freelance']`
   - `name`: trimmed, 2–100 karakter
   - `email`: format email valid, maks 160 karakter
   - `message`: trimmed, 10–2.000 karakter
   - Gagal validasi → `400 { ok: false, code: 'VALIDATION_ERROR', message: '...' }`.
4. **Rate limit ringan:** Batas per IP (in-memory per instance + validasi origin) → bila melampaui, `429 { ok: false, code: 'RATE_LIMITED', message: '...' }`.
5. **Pengiriman via Resend:**
   - `from`: alamat terverifikasi Resend (mis. `Portfolio FDR <onboarding@resend.dev>` saat awal, lalu domain sendiri di v2)
   - `to`: `process.env.CONTACT_TO_EMAIL`
   - `replyTo`: email pengirim (agar Farrel bisa langsung klik *Reply* dari inbox!)
   - `subject`: `[Portfolio · <TopicLabel>] Message from <name>`
   - Gagal provider → `500 { ok: false, code: 'PROVIDER_ERROR', message: '...' }`.

### Pengembangan Lokal & Environment Variables (`.env.example`)

| Variabel | Scope | Fungsi |
| :--- | :---: | :--- |
| `VITE_CONTACT_MOCK` | Client (`true` / `false`) | Jika `true` saat dev lokal dengan `npm run dev`, `src/lib/contact.ts` mensimulasikan jeda 600ms + sukses tanpa perlu menjalankan serverless/kuota Resend. Di produksi (`Vercel`) wajib `false`. |
| `RESEND_API_KEY` | Server-only (`api/`) | Kunci rahasia Resend (tidak pernah berawalan `VITE_`). |
| `CONTACT_TO_EMAIL` | Server-only (`api/`) | Alamat email inbox tujuan Farrel. |
| `CONTACT_FROM_EMAIL` | Server-only (`api/`) | Alamat pengirim Resend (default `onboarding@resend.dev`). |

---

## 7. Routing, Gulir & Transisi

```text
BrowserRouter
 └─ LanguageProvider
     └─ Layout (Navbar, MobileDrawer, Footer, PageTransition)
         ├─ /                 HomePage (About, Work, Capabilities, Contact)
         ├─ /work/:slug       CaseStudyPage
         └─ *                 NotFoundPage
```

- **Vercel SPA Rewrites (`vercel.json`):** Semua path non-`/api/*` diarahkan ke `/index.html` agar direct visit ke `/work/javara-events` tidak 404 di server.
- **Transisi Halaman:** Menggunakan animasi **`opacity` murni** (`@keyframes page-enter`) — **tidak menggunakan `transform`** pada wrapper halaman agar elemen `sticky`/`fixed` (navbar & drawer) tidak terganggu.
- **Gulir Halus & Hash:** Lenis dikelola terpusat di `src/lib/scroll.ts` (`scrollToTarget()`). Navigasi anchor antar-rute (`/work/javara-events` → `/#contact`) memakai `setTimeout` pendek (bukan `requestAnimationFrame`) agar andal saat tab berpindah, dan otomatis menonaktifkan Lenis ketika `prefers-reduced-motion: reduce` aktif.

---

## 8. Keputusan Arsitektur Penting (ADR Ringkas)

| Keputusan | Alasan | Konsekuensi |
| :--- | :--- | :--- |
| **Vite 8 SPA + Vercel Function** (bukan Next.js) | Melanjutkan stack yang sudah dikuasai dari `javara-events-web`, build sangat cepat, bobot bundle ringan, nol kompleksitas SSR. | SEO meta per rute menggunakan tag statis di `index.html` (cukup untuk portofolio yang dibagikan lewat CV/LinkedIn); jika nanti butuh SEO per case study, tambah prerender saat build. |
| **Static TypeScript Data** (tanpa DB) | Konten portofolio jarang berubah, loading instan, gratis, version-controlled lewat Git. | Update proyek dilakukan lewat commit kode (sesuai profil developer). |
| **Vercel `/api/contact` + Resend** (bukan EmailJS) | API key tetap aman di server, `replyTo` rapi, honeypot & validasi berjalan di server, kuota gratis Resend sangat lega (3.000/bln). | Membutuhkan akun Resend & deploy di Vercel (atau tes lokal via `vercel dev`). |
| **CSS Token `@theme` 1:1 dengan Figma** | Memudahkan sinkronisasi Figma ↔ Kode dan membuka jalan bersih untuk Dark Mode di v2. | Perubahan warna harus dilakukan di Figma & `@theme`, bukan hex inline di komponen. |
