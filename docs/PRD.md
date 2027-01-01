# PRD — Website Portofolio Personal (Farrel Danendra / FDR)

Dokumen Product Requirements Document (PRD) ini mengunci **apa yang dibangun, untuk siapa, kriteria keberhasilan tiap fitur, serta batasan cakupan (Non-Goals)** untuk rilis **v1 (MVP Live)**.

| Atribut | Detail |
| :--- | :--- |
| **Produk** | Website Portofolio Personal — **Farrel Danendra (`FDR.`)** |
| **Versi** | v1.0 (27 Desember 2026) |
| **Dokumen Terkait** | [DESIGN.md](DESIGN.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [WBS.md](WBS.md) · [CONTENT.md](CONTENT.md) |

---

## 1. Tujuan & Masalah yang Diselesaikan

Farrel membutuhkan satu rumah digital personal yang:
1. **Meyakinkan Recruiter / Hiring Manager (Magang & Junior/Mid Dev):** Menunjukkan kualitas rekayasa Front-End/Full-Stack, keteraturan arsitektur, pemahaman aksesibilitas, serta cara berpikir *problem-solving* lewat studi kasus nyata (dimulai dari **Javara Events**).
2. **Menarik Calon Klien (Freelance / Kolaborasi):** Memperlihatkan eksekusi *creative design* dan *responsive web design* secara langsung pada website portofolio itu sendiri, dengan jalur komunikasi email yang cepat dan rendah hambatan.
3. **Mudah Dirawat Jangka Panjang:** Tanpa database atau server berat, nol biaya operasional (free tier), dan cukup memperbarui file data lokal ketika proyek baru selesai dibangun.

---

## 2. Target Pengguna & Alur Utama

### Persona A — Recruiter / Tech Lead (Durasi Kunjungan: 45–90 detik)
- **Kebutuhan:** Ingin segera tahu *role*, *tech stack*, melihat 1 studi kasus mendalam + tautan live/GitHub, mengunduh CV, dan tahu cara menghubungi.
- **Alur Utama:** Buka `/` → baca Hero & positioning → klik `Explore Work` / langsung klik **Javara Events** → baca `/work/javara-events` (arsitektur & keputusan desain) → klik `Download CV` atau `Internship / Hiring` di Contact.

### Persona B — Calon Klien / Kolaborator (Durasi Kunjungan: 1–3 menit)
- **Kebutuhan:** Ingin menilai selera desain, kehalusan responsivitas di HP, melihat layanan/kapabilitas apa yang ditawarkan, lalu mengirim pesan singkat.
- **Alur Utama:** Buka `/` (sering dari HP) → rasakan tampilan visual & responsivitas → cek Spotlight karya & section `What I Build` → klik chip `Freelance Project` / `UI/UX Design` di Contact → kirim pesan langsung masuk ke email Farrel (atau klik `Copy Email`).

---

## 3. Spesifikasi Fitur v1 & Acceptance Criteria

### F1 — Navigasi Global & Pengalih Bahasa Bilingual (`ID | EN`)
- **Deskripsi:** Navbar atas bersih yang mengikuti scroll (*scroll-aware*), menampilkan monogram `FDR.`, tautan section (`About`, `Work`, `Capabilities`, `Contact`), toggle bahasa `ID | EN`, dan CTA `Let's Talk ↗`. Pada mobile (`< 768px`), menu beralih ke drawer/sheet.
- **Acceptance Criteria:**
  - Mengklik tautan anchor dari halaman `/` menggulir halus ke section tujuan; mengklik dari `/work/:slug` kembali ke `/` lalu menggulir ke hash tujuan.
  - Mengubah bahasa `ID ↔ EN` memperbarui **seluruh** teks UI dan data proyek secara instan tanpa reload, serta tersimpan di `localStorage` untuk kunjungan berikutnya.
  - Atribut `document.documentElement.lang` ikut berubah (`id` / `en`).
  - Semua target sentuh di navbar & drawer mobile minimal `44 × 44 px`; drawer bisa ditutup lewat tombol tutup, klik backdrop, atau tombol `Esc`.

### F2 — Hero Section & Positioning
- **Deskripsi:** Pembuka halaman bergaya editorial terang dengan metadata mikro (`PORTFOLIO 2026` & status ketersediaan), focal portrait foto diri (`4:5`), *Giant Display Wordmark* (`Farrel Danendra`), paragraf positioning singkat, preview mini karya, serta CTA `Explore Work` & `Download CV`.
- **Acceptance Criteria:**
  - Di desktop `1280px` dan mobile `360px`, tidak ada horizontal overflow akibat *Giant Display Wordmark*.
  - Selama foto asli belum tersedia, komponen menampilkan placeholder portrait `4:5` yang rapi dan proporsional tanpa merusak layout; mengganti foto cukup mengganti 1 aset file.
  - Tombol `Download CV` mengunduh atau membuka PDF CV di tab baru (atau menampilkan state nonaktif yang jelas bila berkas CV belum dipasang).

### F3 — Manifesto & About
- **Deskripsi:** Pernyataan editorial besar dengan kombinasi tipografi Sans + *Italic Serif* aksen biru yang menyala bertahap saat digulir (*word-by-word scroll reveal*), diikuti bio ringkas dan fakta inti nyata (tanpa angka fiktif).
- **Acceptance Criteria:**
  - Saat `prefers-reduced-motion: reduce` aktif, seluruh teks manifesto langsung tampil pada opasitas penuh (100%) tanpa animasi scroll.
  - Seluruh teks terbaca dengan kontras ≥ 4.5:1 pada kondisi aktif.

### F4 — Selected Work (Spotlight v1) & Halaman Detail Studi Kasus (`/work/:slug`)
- **Deskripsi:**
  - Di beranda (`/`): `<ProjectsSection />` merender `<ProjectSpotlight />` untuk proyek flagship **Javara Events** (visual Desktop + Mobile overlap, peran, tech stack, ringkasan, CTA `Read Case Study →` & `Live Site ↗`), diikuti strip tipis `Next Up (In Progress)`.
  - Di `/work/:slug`: Halaman detail studi kasus dinamis berbasis data `src/data/projects.ts` (Overview, Challenge, Design Decisions, Engineering Highlights, Responsive Gallery, Live/GitHub links, dan CTA Contact).
- **Acceptance Criteria:**
  - Menambah 1 objek baru di `src/data/projects.ts` otomatis membuat rute `/work/<slug-baru>` aktif tanpa mengubah konfigurasi router.
  - Mengakses `/work/<slug-tidak-ada>` menampilkan halaman `404` yang rapi dengan tombol kembali ke beranda.
  - Layout Spotlight terisolasi di komponennya sendiri agar di v2 dapat diganti ke Carousel tanpa mengubah halaman lain.

### F5 — Capabilities & Tech Stack
- **Deskripsi:** 4 baris kapabilitas bernomor (`01`–`04`) bergaya editorial dengan pemisah hairline `1px` (*Front-End Engineering*, *UI/UX & Design Systems*, *Full-Stack & Serverless Web*, *Creative Motion & Performance*).
- **Acceptance Criteria:**
  - Hover pada desktop dan tap/expand pada mobile menampilkan highlight aksen biru + ringkasan/daftar teknologi tanpa menimbulkan lonjakan layout (*layout shift*) yang mengganggu.
  - Dapat diakses sepenuhnya lewat keyboard (`Tab` + `Enter`/`Space`).

### F6 — Contact Section (Brief Chips + Copy Email + Serverless Email)
- **Deskripsi:** Bagian kontak dua kolom: info ketersediaan, tombol `Copy Email` 1-klik, dan tautan sosial di kiri; form interaktif dengan **Topic Chips** (`Internship / Hiring`, `Freelance Project`, `UI/UX Design`, `Say Hi`), input `Nama`, `Email`, `Pesan`, dan tombol `Send Message` di kanan.
- **Acceptance Criteria:**
  - Tombol `Copy Email` menyalin alamat email ke clipboard dan menampilkan feedback visual ("Copied!" / "Tersalin!") selama ~2 detik, disertai tautan `mailto:` sebagai cadangan.
  - Validasi client-side berjalan sebelum kirim: nama wajib diisi (≥ 2 karakter), email valid, pesan wajib diisi (≥ 10 karakter, maks 2.000 karakter); pesan galat tampil jelas di bawah tiap input (bukan `alert()`).
  - Form menangani penuh 4 state: `idle`, `submitting` (tombol disabled + indikator loading), `success` (konfirmasi ramah + opsi kirim pesan lain), dan `error` (pesan ramah + fallback `mailto:` agar pesan tetap tersampaikan).
  - Pengiriman memanggil `POST /api/contact` (Vercel Serverless Function → Resend), menyertakan *honeypot* tersembunyi untuk menyaring spam bot, dan tidak mengekspos API key apa pun di client bundle.

### F7 — Footer & Halaman 404
- **Deskripsi:** Footer dengan navigasi ringkas, tautan sosial, hak cipta, dan *giant low-contrast wordmark* di dasar halaman. Halaman `*` (404) tetap selaras secara visual dan bilingual.
- **Acceptance Criteria:**
  - Semua tautan eksternal (`GitHub`, `LinkedIn`, `Live Demo`, dll.) memakai `target="_blank" rel="noopener noreferrer"`.

---

## 4. Non-Functional Requirements (Standar Kualitas)

| Aspek | Target Minimum v1 |
| :--- | :--- |
| **Responsivitas** | Teruji rapi tanpa overflow di `360px` (mobile), `768px` (tablet), `1280px` & `1440px` (desktop). |
| **Aksesibilitas** | Kontras teks ≥ 4.5:1 (WCAG AA), batas input ≥ 3:1, navigasi keyboard lengkap, `aria-label` pada tombol ikon, hormati `prefers-reduced-motion`. |
| **Performa & SEO** | Skor Lighthouse Mobile & Desktop ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO; gambar dalam format WebP dengan dimensi/rasio eksplisit (CLS < 0.1). |
| **Shareability** | Meta title, description, Favicon `FDR`, dan Open Graph image (`1200×630`) tampil rapi saat tautan dibagikan di LinkedIn/WhatsApp. |
| **Keamanan** | Zero secret di kode front-end (`VITE_*` tidak pernah menyimpan API key privat); sanitasi & validasi input di server `/api/contact`. |

---

## 5. Out of Scope / Non-Goals v1 (Batasan Tegas Anti-Ngelantur)

Hal-hal berikut **SENGAJA TIDAK DIBANGUN** pada v1:
- ❌ **Tidak ada Database** (PostgreSQL, Supabase, Firebase Firestore, dll.).
- ❌ **Tidak ada CMS / Admin Panel / Halaman Login.** Update konten cukup lewat Git di `src/data/` & `src/i18n/`.
- ❌ **Tidak ada Fitur Blog / Artikel / Komentar.**
- ❌ **Tidak ada Dark Mode Toggle di v1** (fokus menyempurnakan Light Mode dulu; token disiapkan untuk v2).
- ❌ **Tidak ada Carousel / Horizontal Scroll Proyek di v1** (baru masuk v2 ketika proyek ≥ 3).
- ❌ **Tidak ada WebGL / Three.js 3D sculpture** (dihapus agar fokus visual Hero bersih pada holographic 3D `ProfileCard` dan ukuran bundle tetap ringan).
- ❌ **Tidak ada Testimonial Fiktif atau Metrik Palsu** (mis. "+50 klien" atau "$84k revenue" seperti referensi — hanya tampilkan fakta asli).
- ❌ **Tidak ada Cookie Consent Banner / Third-Party Tracker berat.**

---

## 5.5 Pembaruan v1.5 — Creative Motion, Holographic ProfileCard & Developer Extras (Disetujui Farrel)

Setelah v1 MVP lolos QA, penambahan berikut disetujui dan masuk ke rilis aktif:
- **Editorial Motion (`motion`) & Holographic 3D ProfileCard:** Masked split-word reveal di Hero Wordmark, framed holographic 3D `ProfileCard` (ikon `</>` & glass HUD kontak), 3D perspective tilt + specular glare pada kartu Spotlight, Magnetic CTA buttons, sliding `layoutId` indicator di Capabilities & Navbar scroll-spy, serta reading scroll progress bar.
- **Full-Bleed Edge-to-Edge Layout:** Kanvas penuh 100% lebar viewport (`w-full`) dengan Hero 1 layar penuh (`100svh`) dan display wordmark melintang kiri–kanan.
- **Developer Extras:** Command Palette (`Ctrl+K` / `⌘K`) berbasis native `<dialog>` dengan pencarian bilingual + navigasi keyboard, serta **Responsive Viewport Switcher** (`Split View` | `Desktop 1280px` | `Mobile 360px`) di halaman `/work/javara-events`.

---

## 6. Roadmap Singkat v2 (Setelah v1 Live)

1. Menambah Proyek #2 (**Full-Stack Problem Solving**) dan Proyek #3 (**Creative / Trend-Driven**) ke `src/data/projects.ts`.
2. Migrasi render `<ProjectSpotlight />` → `<ProjectCarousel />` saat jumlah proyek ≥ 3.
3. Opsional: Section **UI Lab / Experiments**, **Dark Mode Toggle**, custom domain, dan Vercel Analytics ringan.
