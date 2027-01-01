# Design System & Alasan Desain — Portofolio Farrel Danendra (FDR)

Dokumen ini menjadi satu-satunya pedoman visual, tipografi, warna, layout, dan interaksi untuk tahap desain di **Figma** (WBS 2) dan implementasi kode (WBS 3).

| Atribut | Detail |
| :--- | :--- |
| **Dokumen Terkait** | [PRD.md](PRD.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [WBS.md](WBS.md) · [CONTENT.md](CONTENT.md) |
| **File Figma (`Final UI`)** | [Portfolio — Farrel Danendra (FDR)](https://www.figma.com/design/yNK88GFtgIjpzWoYrLdB8p) (`yNK88GFtgIjpzWoYrLdB8p`) |
| **Versi** | v1.3 (2 Januari 2027) |

---

## 1. Identitas & Positioning

- **Nama Lengkap / Hero Display:** `Farrel Danendra`
- **Monogram / Mark Ringkas:** `FDR.`
  - *Rekomendasi pemakaian di Figma (untuk diuji saat eksplorasi WBS 2.1.3):*
    - **Navbar kiri & Favicon:** `FDR.` (ringkas, tajam, terasa seperti studio/brand kreatif, hemat ruang di mobile 360px).
    - **Hero Giant Wordmark & Footer Wordmark:** `Farrel Danendra` (membangun pengenalan nama lengkap bagi recruiter magang maupun klien).
- **Positioning:** *Front-End & Full-Stack Developer* dengan spesialisasi *Creative Design, Responsive Web Design, & Design Systems*.
- **Target Audiens:**
  1. **Recruiter / Hiring Manager (Magang & Junior/Mid Role):** Mencari bukti engineering yang rapi, pemahaman arsitektur, aksesibilitas, dan studi kasus *problem-solving*.
  2. **Calon Klien (Freelance / Kolaborasi):** Mencari eksekusi visual modern, pengalaman mobile yang mulus, dan alur kontak yang cepat & meyakinkan.
- **Bahasa:** Bilingual **`ID | EN`** (default disarankan `EN` untuk cakupan luas dengan pengalih instan ke `ID` di navbar, atau mendeteksi bahasa browser pada kunjungan pertama).

---

## 2. Sintesis Referensi Visual (Light Mode First)

Desain memadukan kekuatan dari 3 referensi utama ke dalam **satu bahasa visual tema terang yang konsisten**:

1. **Reva Prasetya *(Jangkar Kanvas Terang & Struktur)*:**
   - Latar belakang terang yang bersih (*crisp off-white*), aksen **Electric / Cobalt Blue**, *giant full-width display wordmark* di Hero, *Featured Project Spotlight* lebar, baris *Capabilities* interaktif dengan garis tipis `1px`, dan 1 pita gelap kontras (*optional contrast band*) untuk ritme scroll.
2. **Tom de Koning *(Editorial Sharpness & Mixed Typography)*:**
   - Metadata mikro di tepi atas (`PORTFOLIO 2026`, status ketersediaan), kombinasi **Bold Geometric Sans + Italic High-Contrast Serif** di pernyataan manifesto, serta penomoran indeks proyek (`01 / 01`).
3. **Askane *(Editorial Accent & Interactive Contact)*:**
   - Kata kunci *italic serif* berwarna aksen di setiap judul section (*Selected **Work***, *What I **Build***, *Let's **Talk***), efek *word-by-word scroll reveal* pada manifesto, **Brief Topic Chips** di form kontak, dan *giant low-contrast wordmark* di bagian bawah footer.

> **Aturan Anti-AI-Slop (Wajib):**
> - Biarkan judul section berdiri bersih tanpa *eyebrow/kicker* bernomor monospace kapital (`00 / ABOUT`, `01 / FEATURED PROJECT`, dst.).
> - Hindari pill hijau berkedip (*"Available for work"*) di sudut Hero, gimmick koordinat GPS (`6°12'S · 106°50'E`), bar `PORTFOLIO 2026`, serta kotak dashed "Coming Soon".
> - Status ketersediaan cukup muncul secara halus dan kontekstual (mis. di dalam `ProfileCard` atau kalimat natural di bagian Contact).

---

## 3. Sistem Warna — Electric Cobalt (Light Mode)

Semua warna disusun sebagai **Figma Variables** (`Color` collection) dan dipetakan langsung 1:1 ke blok `@theme` di `src/index.css` (mengikuti standar token yang sudah terbukti rapi di `javara-events-web`).

| Figma Variable | CSS Token (`@theme`) | Hex | Fungsi | Kontras WCAG AA |
| :--- | :--- | :---: | :--- | :--- |
| `color/bg-canvas` | `--color-bg-canvas` | `#F8FAFC` | Latar utama halaman (*cool crisp paper*) | Basis |
| `color/bg-surface` | `--color-bg-surface` | `#FFFFFF` | Kartu proyek, panel form, navbar elevated | Basis |
| `color/bg-subtle` | `--color-bg-subtle` | `#F1F5F9` | Latar pill netral, placeholder gambar, strip sekunder | Basis |
| `color/text-primary` | `--color-text-primary` | `#0F172A` | Teks utama & judul (Deep Slate Ink) | **17.0 : 1** vs canvas (AAA) |
| `color/text-secondary` | `--color-text-secondary` | `#475569` | Paragraf isi, deskripsi kartu | **7.2 : 1** vs canvas (AAA) |
| `color/text-muted` | `--color-text-muted` | `#526077` | Metadata mikro, caption, label kecil (`12px`) | **5.8 : 1** vs subtle (AA+) |
| `color/accent` | `--color-accent` | `#2563EB` | Aksen utama: teks penekanan, tombol primer, link aktif | **4.9 : 1** vs canvas · **5.2 : 1** teks `#FFF` (AA) |
| `color/accent-hover` | `--color-accent-hover` | `#1D4ED8` | State hover/pressed tombol primer | **6.4 : 1** vs canvas (AA+) |
| `color/accent-vivid` | `--color-accent-vivid` | `#3B82F6` | *Khusus* display wordmark ≥ 48px bold & elemen dekoratif | **3.5 : 1** (Lolos AA Large Text ≥ 3:1) |
| `color/accent-soft` | `--color-accent-soft` | `#EFF6FF` | Highlight latar chip terpilih / hover baris capability | Dekoratif / latar |
| `color/border-hairline` | `--color-border-hairline` | `#E2E8F0` | Garis pemisah editorial `1px`, batas kartu | Dekoratif |
| `color/border-input` | `--color-border-input` | `#64748B` | Batas field form (memenuhi WCAG 1.4.11 ≥ 3:1) | **4.7 : 1** vs `#FFF` |
| `color/contrast-bg` | `--color-contrast-bg` | `#0B1120` | *(Opsional)* 1 pita kontras gelap (mis. banner CTA akhir) | Basis gelap |
| `color/contrast-accent` | `--color-contrast-accent` | `#60A5FA` | Aksen biru terang khusus di atas `contrast-bg` | **7.4 : 1** vs `#0B1120` |
| `color/status-success` | `--color-success` / `bg` | `#15803D` / `#DCFCE7` | Notifikasi email terkirim / status *Available* | ≥ 4.5 : 1 |
| `color/status-error` | `--color-error` / `bg` | `#B91C1C` / `#FEE2E2` | Validasi form gagal / error jaringan | ≥ 4.5 : 1 |

> **Aturan Penggunaan Warna:**
> - **90%** kanvas & permukaan netral (`#F8FAFC` / `#FFFFFF` / `#0F172A`), **10%** aksen Cobalt Blue agar terlihat editorial dan tidak melelahkan mata.
> - `--color-accent-vivid` (`#3B82F6`) **tidak boleh** dipakai untuk teks isi kecil (`< 18px`); gunakan `--color-accent` (`#2563EB`) untuk semua teks kecil dan tombol.

---

## 4. Sistem Tipografi (Mixed Editorial Pairing)

Menggabungkan presisi *developer* dengan rasa *creative editorial* seperti referensi Tom de Koning & Askane:

| Peran | Font Rekomendasi | Paket Fontsource | Kegunaan |
| :--- | :--- | :--- | :--- |
| **Display Wordmark** | **Special Gothic Expanded One** | `@fontsource/special-gothic-expanded-one` | Giant Hero Wordmark & Footer Particle Wordmark (`Farrel Danendra`, weight `400`, tracking `-0.03em`) |
| **Sans (Utama)** | **Bricolage Grotesque** | `@fontsource-variable/bricolage-grotesque` (`opsz.css`) | Judul section, kartu, UI, dan paragraf isi (*variable weight* 200–800 + *optical sizing* `12–96pt`) |
| **Serif (Aksen Italic)** | **Instrument Serif** *(alternatif: Newsreader / Lora)* | `@fontsource/instrument-serif` | Kata penekanan *italic* di judul section & manifesto (contoh: *Selected **Work***, *What I **Build***) |
| **Teknis & Numerik (`--font-mono`)** | **42dot Sans** | `@fontsource-variable/42dot-sans` (Latin `300–800` + `tabular-nums`) | Indeks angka (`01–04`), tahun & periode, tag tech stack, `Ctrl K`, `EN \| ID`, dan dimensi vektor `TechText` |

### Skala Tipografi Acuan (Desktop 1280px → Mobile 360px)

| Token | Desktop | Mobile | Line Height | Tracking |
| :--- | :---: | :---: | :---: | :---: |
| `display-wordmark` | `clamp(3.25rem, 11vw, 9.5rem)` | `~52px` (2 baris rapi jika penuh) | `0.92` | `-0.04em` |
| `heading-manifesto` | `48px–56px` | `28px–32px` | `1.15` | `-0.025em` |
| `heading-section` | `40px–48px` | `28px–32px` | `1.12` | `-0.02em` |
| `heading-card` | `24px–28px` | `20px–22px` | `1.25` | `-0.015em` |
| `body-lg` | `18px` | `16px` | `1.6` | `0` |
| `body-base` | `16px` | `15px–16px` | `1.65` | `0` |
| `micro-label` (Mono) | `12px` uppercase | `11px–12px` uppercase | `1.4` | `+0.10em` |

---

## 5. Grid, Breakpoint & Responsivitas

- **Pendekatan:** *Fluid Full-Bleed Edge-to-Edge* (Mobile-First, tanpa batas box sempit `max-w-7xl` di desktop sehingga layar `1280px`–`1920px+` terasa penuh dan monumental ala *Reva Prasetya*):
  - **Mobile:** `360px` (`px-4` = `16px`)
  - **Tablet (`sm`/`md`):** `768px` (`px-6` = `24px`)
  - **Desktop (`lg`/`xl`):** `1280px`–`1920px+` — penuh 100% lebar viewport dengan gutter tepi editorial (`lg:px-10 xl:px-14`), Hero setinggi penuh 1 layar (`min-h-[calc(100svh-4.5rem)]`), dan *Giant Display Wordmark* `clamp(2.85rem, 11.1vw, 15.5rem)` melintang penuh kiri–kanan. Paragraf teks panjang tetap dibatasi measure keterbacaan (`max-w-xl` / `max-w-3xl`).
- **Target Sentuh:** Semua tombol, tautan nav mobile, chip topik, dan tombol copy minimal **`44 × 44 px`**.

---

## 6. Spesifikasi Section Beranda (`/`) & Case Study (`/work/:slug`)

### A. Beranda (`/`) — Alur 1 Kanvas Tunggal (`#F8FAFC`, Tanpa Garis Pemisah Antar-Section)

1. **Top Navbar (Transparent Progressive Bokeh Floating Header):**
   - Latar transparan dengan 4 lapis *feathered* `backdrop-filter: blur(...)` + `mask-image` agar teks di belakangnya memudar lembut seperti *camera bokeh* tanpa batas kotak kaku, ditambah garis *scroll progress* `2px` di tepi atas.
   - Kiri: Monogram `FDR.` · Tengah: `About`, `Work`, `Capabilities`, `Contact` · Kanan: tombol `Ctrl K` (Command Palette), toggle `[ EN | ID ]`, dan pill `Let's Talk ↗` (di mobile: `FDR.` + `[EN|ID]` + drawer `<dialog>`).
2. **Hero Section (5-Plane Swiss Architectural Parallax + Foto Asli Farrel + 3D Mouse Camera Depth + Light Mode Mist Dissolve):**
   - **5 bidang kedalaman optik (100% tema terang selaras Electric Cobalt):**
     - *Plane 1 (`z-0`):* Langit pagi berkabut terang (`arch-sky.jpg`, scroll `+320px`, mouse `+4px`).
     - *Plane 2 (`z-10`):* Cutout arsitektur museum beton minimalis bergaya Swiss/Tadao Ando (`arch-mid.png`, scroll `+165px`, mouse `-8px`).
     - *Plane 3 (`z-20`):* Giant interactive **`Farrel Danendra`** (`TechText`, **Electric Cobalt `#2563EB`** + aksen tinta gelap saat hover/klik, scroll terdalam `+440px` sehingga tenggelam di belakang potret & dinding parapet beton).
     - *Plane 4 (`z-25`):* Potret transparan asli Farrel (`PROFILE.heroPortraitUrl ?? PROFILE.portraitUrl`, scroll `+48px`, mouse `-16px`) berdiri rapi tepat di balik dinding parapet beton.
     - *Plane 5 (`z-30`):* Cutout dinding parapet beton lurus & lantai teras (`arch-terrace.png`, *anchor* `1.0x`, mouse `-20px`) yang menyembunyikan batas bawah pinggang potret secara natural.
   - **Pita Editorial Bawah (`z-40`, 100% Light Mode Ink):** Di desktop menempati sisi kiri (kartu kaca putih *Javara Events* saja, sejajar rapi di dasar) & kanan (intro tinta gelap + CTA `Explore Work ↓` & `Download CV`) dengan veil lembut `.hero-flank-veil`; di mobile mengalir bersih langsung di bawah panggung gambar.
   - **Transisi Hero → About (Monotonic Light Mist Dissolve):** Lantai beton terang melarut halus melalui `.hero-mist-dissolve` 100% ke `var(--color-bg-canvas)` (`#F8FAFC`) tanpa garis, tanpa pita warna, dan tanpa loncatan gelap → terang.
3. **Manifesto & About (Scroll-Reveal Statement + Timeline):**
   - Mengalir langsung di atas kanvas `#F8FAFC` tanpa `border-y`.
   - Pernyataan editorial besar (Bricolage Grotesque + *Instrument Serif Italic* Cobalt) dengan *word-by-word scroll reveal*, diikuti bio ringkas, 3 fakta nyata terverifikasi, dan lini masa *Experience & Education*.
4. **Selected Work — Flagship Spotlight (`Javara Events` · 3D Concave Carousel):**
   - Judul section bersih *Selected **Work*** (tanpa eyebrow bernomor) diikuti wordmark raksasa Electric Cobalt **`Javara Events`**.
   - **3D Concave Cylindrical Edge-Blur Carousel** (`src/components/ui/concave-carousel.tsx`): ukuran kartu aktif sinkron via CSS tokens (`clamp(580px, min(52vw, 95vh), 960px)` di desktop, ~50–52% lebar layar), 8 tangkapan layar nyata Javara (Portal, Katalog, Detail, Pendaftaran, AI Promo Studio, Kelola Event, Pendaftar, Dashboard), *optical edge blur* yang larut ke `#F8FAFC`, drag inersia, navigasi keyboard + tombol `44 × 44 px`, counter `01 / 08`, dan Lightbox `<dialog>` klik-untuk-perbesar.
   - Di bawah carousel: ringkasan editorial, stack ringkas, tombol **`Read Case Study →`** & **`Live Site ↗`**, serta jangkar tipografi fakta nyata (`ID | EN`, `2026`).
5. **Capabilities & Stack (Split Interactive Showcase):**
   - Judul section *What I **Build*** di atas kanvas `#F8FAFC` tanpa pembatas section.
   - Layout split 2 kolom (`lg:grid-cols-12`): kolom kiri (`role="tablist"`, `col-span-5`) memuat 4 baris tetap (`01 Front-End Engineering`, `02 UI/UX & Design Systems`, `03 Full-Stack & Serverless Web`, `04 Creative Motion & Delivery`) dengan garis indikator Cobalt `3px`, highlight `bg-accent-soft/85`, navigasi keyboard penuh (`ArrowUp`/`ArrowDown`/`Home`/`End`), dan tinggi konstan (`0px` lompatan/flicker); di mobile (`< 1024px`) tampil ringkas agar tab dan kartu langsung terlihat bersamaan.
   - Kolom kanan (`role="tabpanel"` sticky, `col-span-7`) menampilkan **4 Live Interactive Craft Specimen** (`src/components/sections/CapabilitySpecimen.tsx`: State Machine komponen, Swatch Token & Kontras WCAG, Trace Request Serverless `POST /api/contact`, dan Kurva `--ease-editorial` + gerbang delivery), deskripsi, badge stack tanpa duplikasi, bukti proyek nyata, serta tautan langsung ke `/work/javara-events`.
6. **Contact Section (Sticky Split-Screen Editorial + Holographic `ProfileCard` + Serverless Email):**
   - **Kolom Kiri (Sticky `100svh`, tanpa `border-r`):** Latar lembut `AuroraFlow` Light Cobalt dengan *feathering* halus di tepi atas, kanan, dan bawah (`.contact-aurora-feather`) agar melebur alami ke `#F8FAFC`, menampilkan **Holographic 3D `<ProfileCard />`** (potret transparan Farrel + pola `</>` + status ketersediaan + tombol `Contact` yang langsung memfokuskan form) di atas caption & wordmark raksasa `Contact` / `Kontak`.
   - **Kolom Kanan (Scrollable Editorial):**
     - 2 paragraf pembuka ringkas tanpa *hard sell*.
     - Form serverless `/api/contact` langsung di bawah intro dengan 2 pilihan topik fokus (**`Internship / Hiring`** & **`Freelance Project`**) dan field `bg-bg-surface`.
     - Bar metadata 3 kolom: `Response (Within 24 hours)` · `Based in (Greater Jakarta, ID)` · **Jam Jakarta real-time (`HH:MM:SS GMT+7`)** dalam `42dot Sans` `tabular-nums`.
     - Email besar bergaris bawah (`farrelrifqi02@gmail.com`) + pill **`Copy`** & tautan sosial (`LinkedIn ↗`, `GitHub ↗`, `CV PDF ↗`).
7. **Footer:**
   - Mengalir di atas kanvas `#F8FAFC` tanpa batas atas *full-bleed*.
   - Baris navigasi ringkas (`About`, `Work`, `Capabilities`, `Contact`), tombol kembali ke atas, hak cipta `© 2026 Farrel Danendra Rifqi`, dan **Interactive Cursor-Driven Particle Typography Wordmark** (`Farrel Danendra`, `Special Gothic Expanded One`, Electric Cobalt) dengan *curtain reveal*.

### B. Halaman Detail Studi Kasus (`/work/javara-events`)

Dirancang khusus agar recruiter dan klien melihat **cara berpikir & eksekusi nyata** dari Capstone Asah 2026:
1. **Header Case Study:** Tombol `← Back to Work`, judul *Javara Events*, subtitle bilingual, tombol `Live Demo ↗` & `GitHub Repo ↗`.
2. **Overview Strip (4 kolom):** Role (`UI/UX Designer & Front-End PIC`), Program (`Capstone Asah 2026 — Dicoding × GoTo`), Timeline (`Nov – Des 2026`), Stack (`Vite 8, React 19, TS, Tailwind v4, Radix UI, Lenis`).
3. **Hero Showcase:** Visual mockup Desktop + Mobile berkualitas tinggi.
4. **Narasi Terstruktur:**
   - *01 The Challenge:* Event kolaborasi Javara sebelumnya tanpa sistem pendaftaran terpadu, materi promosi manual, dan pertanyaan peserta dijawab satu per satu.
   - *02 Design Decisions:* Pembuatan Design System dari Figma Variables → `@theme` Tailwind v4, tipografi Lora + Plus Jakarta Sans, kontras WCAG AA, dan mobile-first 360px.
   - *03 Engineering Highlights:* Portal peserta bilingual (`ID | EN`) + Panel Admin lengkap (CRUD event, check-in + ekspor CSV 1-klik, AI Promo Studio 4:5 & 9:16 dengan micro 3D tilt & Lightbox, Dashboard Analitik & Sentimen AI).
   - *04 Responsive Gallery:* Perbandingan tampilan Desktop vs Mobile (Peserta & Admin).
5. **Footer CTA:** Ajakan diskusi / tombol kembali ke beranda & section Contact.

---

## 7. Draft Copywriting Awal (Bilingual `ID | EN`)

Siap dipakai langsung sebagai teks riil di Figma (bukan *Lorem Ipsum*):

| Bagian | English (`EN`) | Bahasa Indonesia (`ID`) |
| :--- | :--- | :--- |
| **Status Badge** | `AVAILABLE FOR INTERNSHIP & FREELANCE` | `TERSEDIA UNTUK MAGANG & FREELANCE` |
| **Hero Intro** | Front-End & Full-Stack Developer crafting creative, responsive web interfaces—from structured Figma design systems to clean production code. | Front-End & Full-Stack Developer yang merancang antarmuka web kreatif dan responsif—dari design system Figma yang terstruktur hingga kode produksi yang rapi. |
| **Hero CTA** | `Explore Work` · `Download CV` | `Lihat Karya` · `Unduh CV` |
| **Manifesto** | I design & engineer digital experiences that feel *effortless*—balancing bold visual craft, responsive precision, and reliable code. | Saya merancang & membangun pengalaman digital yang terasa *mengalir*—memadukan visual berkarakter, presisi responsif, dan kode yang andal. |
| **Work Heading** | Selected *Work* | Karya *Pilihan* |
| **Capabilities Heading** | What I *Build* | Yang Saya *Bangun* |
| **Contact Heading** | Let's build something *meaningful.* | Mari bangun sesuatu yang *bermakna.* |
| **Topic Chips** | `Internship / Hiring` · `Freelance Project` | `Peluang Magang` · `Proyek Freelance` |

---

## 8. Prinsip Gerak & Aksesibilitas (*Motion Guidelines*)

- **Kurva Utama:** `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` (halus, tegas, tidak memantul berlebihan).
- **Smooth Scroll:** Lenis aktif di desktop/perangkat normal, otomatis nonaktif saat `prefers-reduced-motion: reduce`.
- **Scroll Reveal Manifesto:** Perubahan opasitas teks per kata/frasa berdasarkan posisi scroll; pada `reduced-motion`, seluruh teks tampil langsung dengan opasitas penuh.
- **Editorial Scroll-Driven Parallax:** Memakai **CSS Scroll-Driven Animations** natif (`view-timeline`, `animation-timeline`, `animation-range`) dengan `@supports ((animation-timeline: view()) and (animation-range: entry))` agar berjalan di *compositor thread* (`transform: translate3d` & `opacity` saja) + *fallback* ringan `IntersectionObserver` + `rAF` (`src/lib/parallaxFallback.ts`) untuk browser tanpa dukungan natif. Semua pembungkus stage memakai `overflow: clip` (bukan `overflow: hidden`) agar *document viewport* tetap menjadi *scrollport* aktif. Seluruh parallax mati total saat `prefers-reduced-motion: reduce`, dan efek multi-kolom (Manifesto, Javara dual-device, Contact, Case Study gallery) hanya aktif di desktop (`≥ 1024px`) agar tata letak vertikal mobile (`360px`) bebas tumpang tindih.
- **Transisi Halaman:** Memakai `opacity` murni agar tidak merusak elemen `fixed` atau `sticky` (pelajaran teknis langsung dari `javara-events-web`).
