# Portfolio — Farrel Danendra (FDR.)

Website portofolio personal **Farrel Danendra Rifqi (`FDR.`)** — Front-End & Full-Stack Web Developer berfokus pada *Creative Design, Responsive Web Design, & Design Systems*.

- **Arsitektur:** Static React SPA (tanpa database) + Vercel Serverless Function (`/api/contact.ts`) + Resend Email API
- **Bahasa:** Bilingual **`ID | EN`** (type-safe dictionary di `src/i18n/`)
- **Sistem Desain:** Light Mode Electric Cobalt (WCAG AA) — disinkronkan 1:1 dengan [Figma Design System & Final UI](https://www.figma.com/design/yNK88GFtgIjpzWoYrLdB8p)

---

## Dokumen Proyek

| Berkas | Isi |
| :--- | :--- |
| [AGENTS.md](AGENTS.md) | Aturan kerja & guardrails anti-ngelantur |
| [docs/PRD.md](docs/PRD.md) | Tujuan produk, acceptance criteria, dan daftar Non-Goals v1 |
| [docs/DESIGN.md](docs/DESIGN.md) | Token warna + WCAG AA, tipografi, layout, motion, dan tautan Figma |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Struktur folder, arah dependensi, kontrak tipe, dan kontrak `/api/contact` |
| [docs/WBS.md](docs/WBS.md) | Paket kerja bertahap v1 (MVP Live) & v2 (Ekspansi) |
| [docs/CONTENT.md](docs/CONTENT.md) | Data faktual terverifikasi dari CV & proyek Javara Events |

---

## Tech Stack

- **Core:** Vite 8 · React 19 · TypeScript (`strict`) · React Router v7
- **Styling & UI:** Tailwind CSS v4 (`@theme` tokens) · Radix UI Slot · `class-variance-authority` · `lucide-react`
- **Tipografi & Motion:** `@fontsource/special-gothic-expanded-one` (wordmark) · `@fontsource-variable/bricolage-grotesque` (variable `wght` + `opsz`) · `@fontsource/instrument-serif` · `@fontsource-variable/42dot-sans` (teknis & numerik `tabular-nums`) · `motion` (Holographic 3D `ProfileCard`, TiltCard3D, Magnetic, Scroll-Spy & Progress) · React Bits `TechText` · Componentry `AuroraFlow` & `CursorDrivenParticleTypography` · CSS Scroll-Driven Parallax · Lenis smooth scroll
- **Developer Extras:** Command Palette (`Ctrl+K` / `⌘K`) bilingual native `<dialog>` & Responsive Viewport Switcher (`Split` / `Desktop` / `Mobile`) di halaman Case Study
- **Serverless & Kualitas Kode:** Vercel Functions (`/api/contact.ts`) · Resend · Oxlint · Prettier (`prettier-plugin-tailwindcss`)

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js 20.19+ / 22.12+ / 24+**.

```bash
npm install
cp .env.example .env
npm run dev           # http://localhost:5173 (mode mock kontak aktif secara default)
npm run typecheck     # cek tipe ketat (tsc -b)
npm run lint          # Oxlint
npm run build         # tsc -b && vite build
npm run preview       # pratinjau build produksi
```

### Deploy ke Vercel (Gratis + Serverless Email)

1. Push repo ini ke GitHub dan impor di **Vercel**.
2. Buat API key gratis di **Resend** (`resend.com`).
3. Tambahkan **Environment Variables** di Vercel Project Settings:
   - `VITE_CONTACT_MOCK` = `false`
   - `RESEND_API_KEY` = `re_...` *(server-only)*
   - `CONTACT_TO_EMAIL` = `farrelrifqi02@gmail.com` *(server-only)*
   - `CONTACT_FROM_EMAIL` = `Portfolio FDR <onboarding@resend.dev>` *(atau domain terverifikasi)*
4. Deploy — semua rute SPA (`/work/javara-events`, dll.) dan `POST /api/contact` langsung bekerja lewat `vercel.json`.

---

## Cara Memperbarui Konten Nanti

- **Ganti Foto Profil Hero / Contact:** Simpan potret PNG/WebP transparan di `public/images/hero/` atau `public/images/farrel-portrait.png`, lalu atur `heroPortraitUrl` / `portraitUrl` di `src/data/profile.ts`.
- **Tambah Screenshot Proyek:** Simpan di `public/images/work/`, lalu daftarkan pada `media.gallery` di `src/data/projects.ts`.
- **Tambah Proyek Baru (v2):** Tambah objek baru ke array `PROJECTS` di `src/data/projects.ts` — rute `/work/:slug` otomatis aktif. Saat proyek mencapai 3+, ganti komponen render di `src/components/sections/ProjectsSection.tsx` ke `<ProjectCarousel />`.
