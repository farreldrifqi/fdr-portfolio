# WBS — Website Portofolio Personal (Farrel Danendra / FDR)

Dokumen Work Breakdown Structure (WBS) ini menjadi acuan pengerjaan bertahap (*living portfolio*) untuk website portofolio personal **Farrel Danendra (FDR)** — dengan fokus positioning **Front-End & Full-Stack Developer** berkarakter **Creative & Responsive Web Design**.

| Atribut | Detail |
| :--- | :--- |
| **Pemilik Proyek** | Farrel Danendra (`FDR`) |
| **Versi Dokumen** | v1.1 (27 Desember 2026) |
| **Tujuan Utama** | 1) Melamar magang / peran *Front-End & Full-Stack Developer*<br>2) Personal branding & akuisisi klien freelance |
| **Mode Pengerjaan** | Solo side-project bertahap (Rilis **v1 MVP Live** → Iterasi **v2 Ekspansi**) |
| **Alur Kerja** | Blueprint → **Desain Figma dulu** → Implementasi Kode → QA → Deploy |
| **Arsitektur** | Static SPA (tanpa database) + Serverless Email Function + Bilingual (`ID \| EN`) |
| **Tech Stack Inti** | Vite 8, React 19, TypeScript, React Router v7, Tailwind CSS v4 (`@theme`), Radix UI + CVA (`shadcn/ui`), `lucide-react`, Lenis, Fontsource, Vercel Serverless + Resend |
| **File Figma** | [Portfolio — Farrel Danendra (FDR)](https://www.figma.com/design/yNK88GFtgIjpzWoYrLdB8p) |

---

## Struktur Tingkatan WBS

| Tingkat | Arti | Contoh |
| :---: | :--- | :--- |
| **1** | Area kerja / fase | `2` Desain UI/UX & Design System |
| **2** | Hasil kerja (*deliverable*) | `2.1` Design System (Figma) |
| **3** | Paket kerja terukur dengan output jelas | `2.1.2` Variabel warna Light Mode & audit kontras WCAG AA |

---

## Keputusan & Asumsi Arsitektur

1. **Tanpa Database (Data-Driven Static):** Data proyek, profil, dan kapabilitas disimpan di file TypeScript lokal (`src/data/*.ts`). Menambah proyek baru cukup menambah 1 objek data + aset gambar tanpa mengubah struktur halaman.
2. **Spotlight → Carousel Ready:** Komponen `<ProjectsSection />` memisahkan data (`src/data/projects.ts`) dari tampilan. Pada **v1** (1 proyek flagship: *Javara Events*), tampilan menggunakan `<ProjectSpotlight />`. Saat proyek mencapai 3+, tampilan dapat diganti ke `<ProjectCarousel />` tanpa membongkar halaman lain.
3. **Serverless Contact (Email):** Form kontak mengirim `{ topic, name, email, message }` ke Vercel Serverless Function (`/api/contact.ts`) yang meneruskan email via **Resend**, dilengkapi honeypot anti-spam, rate limit ringan, dan validasi server-side.
4. **Bilingual Type-Safe (`ID | EN`):** Pengalih bahasa di navbar memakai React Context + `localStorage` dengan tipe `LocalizedText = { id: string; en: string }` agar tidak ada teks yang terlewat diterjemahkan.
5. **Light-Mode First (Siap Dark Mode di v2):** Desain v1 fokus pada tema terang (kanvas off-white + aksen **Electric / Cobalt Blue**). Semua warna dibangun lewat token semantik (`@theme`) 1:1 dengan Figma.
6. **Foto Profil Modular:** Area foto Hero memakai *placeholder* rasio portrait editorial (`4:5`) sehingga foto asli bisa langsung dimasukkan cukup dengan mengisi `portraitUrl` di `src/data/profile.ts`.

---

## Milestone v1 — Launch Ready (MVP Live)

| ID | Uraian Paket Kerja | Output / Kriteria Selesai | Status |
| :--- | :--- | :--- | :---: |
| **1** | **Strategi, Konsep & Konten** | | |
| **1.1** | **Blueprint & Perencanaan** | | |
| 1.1.1 | Finalisasi positioning, referensi visual (Reva Prasetya, Tom de Koning, Askane), dan arah desain | `docs/DESIGN.md` disetujui | Selesai |
| 1.1.2 | Finalisasi WBS, PRD (cakupan & non-goals), Arsitektur teknis, template konten, dan aturan kerja (`AGENTS.md`) | `docs/WBS.md`, `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT.md`, `AGENTS.md` siap | Selesai |
| **1.2** | **Copywriting Bilingual & Aset** | | |
| 1.2.1 | Lengkapi data pribadi asli dari CV & finalisasi teks `ID` dan `EN` untuk Hero, Manifesto/About, Capabilities, Contact Chips, dan Footer | `docs/CONTENT.md`, `src/data/profile.ts`, `src/i18n/en.ts`, `src/i18n/id.ts` selesai | Selesai |
| 1.2.2 | Susun narasi studi kasus **Javara Events** (`ID` & `EN`) | `src/data/projects.ts` lengkap | Selesai |
| 1.2.3 | Aset visual: salin CV PDF ke `public/`, buat Favicon & OG image, tambah foto profil editorial + screenshot asli Javara WebP | CV PDF, Favicon, OG image selesai; foto profil & screenshot asli menyusul (`[TODO]`) | Sebagian |
| **2** | **Desain UI/UX & Design System (Figma)** | | |
| **2.1** | **Design System & Eksplorasi Brand** | | |
| 2.1.1 | Setup file Figma (`00 Cover`, `01 Foundations`, `02 Components`, `03 Final UI Desktop`, `04 Final UI Mobile`) | File Figma `yNK88GFtgIjpzWoYrLdB8p` aktif | Selesai |
| 2.1.2 | Buat Figma Variables (Primitives, Color Light Mode Cobalt, Spacing & Radius) dengan scopes & syntax `var(--...)` + specimen WCAG AA | Collection & `01 Foundations` selesai | Selesai |
| 2.1.3 | Kunci pasangan tipografi (`Plus Jakarta Sans` + `Instrument Serif` + `JetBrains Mono`) & Hero Wordmark `Farrel Danendra` + monogram `FDR.` | 9 Text Styles aktif | Selesai |
| 2.1.4 | Rancang komponen inti reusable di `02 Components` (`Button`, `TopicChip`, `TechBadge`, `CapabilityRow`, `NavbarDesktop`, `NavbarMobile`) | Komponen terikat ke Figma Variables | Selesai |
| **2.2** | **Mockup Responsif (Desktop 1280px & Mobile 360px)** | | |
| 2.2.1 | Mockup Beranda (`/`) Desktop 1280px & Mobile 360px | `03 Final UI Desktop` & `04 Final UI Mobile` terverifikasi screenshot | Selesai |
| 2.2.2 | Mockup Halaman Detail Studi Kasus (`/work/javara-events`) Desktop 1280px | Frame Case Study selesai | Selesai |
| 2.2.3 | Mockup Mobile Navigation Drawer (`360px`) | Frame Mobile Drawer Open selesai | Selesai |
| 2.2.4 | Spesifikasi gerak & interaksi mikro (`--ease-editorial`, scroll reveal, `opacity` transition, `prefers-reduced-motion`) | Tercatat di `docs/DESIGN.md` & `src/index.css` | Selesai |
| **3** | **Front-End Engineering** | | |
| **3.1** | **Fondasi Aplikasi** | | |
| 3.1.1 | Inisialisasi proyek di `d:\Portofolio`: Vite 8, React 19, TypeScript (`strict`), React Router v7, Tailwind CSS v4, Radix UI + CVA, `lucide-react`, Lenis, Fontsource | `typecheck`, `lint`, `build` lolos 0 error & 0 warning | Selesai |
| 3.1.2 | Setup kualitas kode: Oxlint, Prettier (`prettier-plugin-tailwindcss`), alias impor `@/` | Konfigurasi aktif & bersih | Selesai |
| 3.1.3 | Salin token Figma Variables 1:1 ke `@theme` di `src/index.css` + bangun komponen dasar `src/components/ui/` | Token 1:1 dengan Figma | Selesai |
| 3.1.4 | Setup sistem Bilingual (`LanguageProvider`, `en.ts`, `id.ts`, `LocalizedText`) dan `src/data/` | Type-safe & persisten `localStorage` | Selesai |
| **3.2** | **Shell & Halaman Utama** | | |
| 3.2.1 | Layout global: Navbar (scroll-aware + toggle `ID\|EN` + native `<dialog>` mobile drawer), Footer + giant subtle wordmark, Lenis, PageTransition (`opacity`) | Selesai & terverifikasi | Selesai |
| 3.2.2 | Section **Hero** (wordmark, focal portrait `4:5` slot, positioning, CTA *Explore Work* & *Download CV*, kartu studi kasus terbaru) | Responsif 360px–1280px | Selesai |
| 3.2.3 | Section **Manifesto / About** (*word-by-word scroll reveal* + 3 fakta terverifikasi + timeline perjalanan CV) | Aman `prefers-reduced-motion` | Selesai |
| 3.2.4 | `<ProjectsSection />` + `<ProjectSpotlight />` untuk **Javara Events** + `<NextUpStrip />` | Siap upgrade ke Carousel di v2 | Selesai |
| 3.2.5 | Section **Capabilities & Tech Stack** (4 baris interaktif hover/tap dengan panel detail & badge tools) | Aksesibel keyboard & sentuh | Selesai |
| 3.2.6 | Halaman Detail Studi Kasus (`/work/:slug`) dan Halaman `404` | Routing dinamis dari `src/data/projects.ts` | Selesai |
| **4** | **Serverless Contact (Email)** | | |
| **4.1** | **UI Form & Utilitas Kontak** | | |
| 4.1.1 | Section **Contact**: *Brief Radio Chips*, form validasi (`blur`/`input`/`submit`), tombol *Copy Email* 1-klik + `mailto:` fallback, tautan sosial | Semua state (idle/loading/sukses/gagal) lengkap | Selesai |
| **4.2** | **Serverless Function & Anti-Spam** | | |
| 4.2.1 | Endpoint Vercel Serverless `api/contact.ts` terintegrasi **Resend** (subjek `[Portfolio · <Topic>]`, `replyTo`, HTML escaped) | Siap deploy di Vercel | Selesai |
| 4.2.2 | Validasi server-side, field *honeypot*, rate limit ringan per IP, dan `VITE_CONTACT_MOCK` untuk dev lokal | Selesai & typechecked | Selesai |
| **5** | **QA, Performa, SEO & Deploy v1** | | |
| **5.1** | **Pengujian & Optimasi** | | |
| 5.1.1 | Uji responsivitas (`360px`, `1280px`), ganti bahasa `ID ↔ EN`, navigasi `/work/javara-events`, dan alur form kontak di browser | Lolos 100% di browser (0 error, 0 overflow) | Selesai |
| 5.1.2 | Metadata SEO (`index.html`), Favicon `FDR.`, Open Graph preview `og-image.svg`, `robots.txt` | Selesai | Selesai |
| **5.2** | **Publikasi Produksi (Aksi Farrel)** | | |
| 5.2.1 | Push ke GitHub, hubungkan ke Vercel, pasang env `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `VITE_CONTACT_MOCK=false` | Menunggu akun Vercel & Resend Farrel | Belum |
| 5.2.2 | Upload foto profil asli & screenshot asli Javara + tes kirim email end-to-end di URL produksi | Menunggu aset foto dari Farrel | Belum |
| **5.5** | **v1.5 Creative Upgrade (Paket C — Motion, 3D & Dev Extras)** | | |
| 5.5.1 | Editorial Motion Pack (`motion`) + Framed Holographic 3D `ProfileCard` (pola `</>`) + Full-Bleed Edge-to-Edge Layout | Terpasang & aman `prefers-reduced-motion` | Selesai |
| 5.5.2 | ~~Interactive 3D WebGL Sculpture (`three`)~~ — Dihapus atas keputusan desain Farrel agar fokus Hero bersih & bundle ringan | Dihapus bersih (`three` di-uninstall) | Dibatalkan |
| 5.5.3 | Command Palette (`Ctrl+K` / `⌘K`) bilingual native `<dialog>` & Responsive Viewport Switcher (`Split` / `Desktop` / `Mobile`) di Case Study | Terpasang & terverifikasi browser | Selesai |

---

## Milestone v2 — Ekspansi & Creative Polish (Berkelanjutan)

| ID | Paket Kerja | Pemicu / Kapan Dikerjakan |
| :--- | :--- | :--- |
| **6.1** | Tambah **Proyek #2 (Full-Stack Problem Solving)** ke `src/data/projects.ts` + studi kasus | Setelah proyek #2 selesai |
| **6.2** | Tambah **Proyek #3 (Creative / Trend-Driven)** + migrasi `<ProjectSpotlight />` ke `<ProjectCarousel />` | Saat jumlah proyek mencapai 3+ |
| **6.3** | Tambah section **UI Lab / Experiments** (showcase komponen kreatif & micro-interaction) | Opsional |
| **6.4** | Tambah **Dark Mode Toggle** (memanfaatkan token semantik `@theme`) | Opsional |
| **6.5** | Custom domain + analytics ringan (Vercel Analytics) | Saat domain siap |
