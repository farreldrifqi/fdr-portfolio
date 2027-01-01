# AGENTS.md — Aturan Kerja Proyek Portofolio Farrel Danendra (FDR)

Dokumen ini adalah **guardrail kerja harian** agar desain, arsitektur, dan implementasi kode selalu konsisten dan tidak keluar dari cakupan (*anti-ngelantur*).

---

## 1. Peta Dokumen (Single Source of Truth)

Baca dokumen yang relevan sebelum mengubah desain atau kode. Jangan menduplikasi isi dokumen lain ke sini.

| Berkas | Tanggung Jawab |
| :--- | :--- |
| `docs/PRD.md` | Tujuan produk, *Acceptance Criteria* tiap fitur, dan daftar tegas **Non-Goals v1** |
| `docs/DESIGN.md` | Sistem desain Light Mode (Electric Cobalt), token warna + WCAG AA, tipografi, layout, motion, dan copywriting |
| `docs/ARCHITECTURE.md` | Struktur folder, arah dependensi, tipe TypeScript, pola Spotlight → Carousel, bilingual `ID\|EN`, dan kontrak `/api/contact` |
| `docs/WBS.md` | Paket kerja bertahap v1 (MVP Live) & v2 (Ekspansi) serta pelacakan status |
| `docs/CONTENT.md` | Fakta asli pribadi Farrel, tautan sosial, dan data terverifikasi proyek **Javara Events** |

Jika mengubah kontrak data, endpoint `/api/contact`, atau keputusan desain, perbarui dokumen terkait pada sesi yang sama.

---

## 2. Guardrails Anti-Ngelantur (Wajib Dipatuhi)

1. **Hormati Batasan Scope (`docs/PRD.md` Bagian 5):**
   - Jangan menambahkan database, CMS, autentikasi/login, blog, WebGL/Three.js, dark mode toggle, atau carousel proyek pada **v1** tanpa instruksi eksplisit dari Farrel.
   - Jangan memasang dependency npm baru di luar stack yang tercantum di `docs/ARCHITECTURE.md` tanpa persetujuan terlebih dahulu.
2. **Dilarang Mengarang Fakta Pribadi atau Metrik Palsu:**
   - Ambil seluruh bio, tautan, riwayat, dan fakta proyek dari `docs/CONTENT.md`.
   - Jika data bertanda `[TODO]` belum tersedia, gunakan placeholder yang rapi dan transparan—**jangan pernah** menulis angka klien/revenue fiktif atau testimonial buatan.
3. **Kepatuhan Sistem Desain (`docs/DESIGN.md`):**
   - Fokus tema terang (**Light Mode**) dengan aksen **Electric / Cobalt Blue**.
   - **Dilarang menulis kode warna hex mentah** di komponen JSX/TSX; selalu gunakan class token dari blok `@theme` di `src/index.css`.
   - `--color-accent-vivid` (`#3B82F6`) hanya boleh untuk display wordmark ≥ 48px bold atau elemen dekoratif; teks kecil dan tombol wajib memakai `--color-accent` (`#2563EB`) demi kontras WCAG AA.
   - Hindari tampilan generik ala template AI (**Anti-AI-Slop Discipline** — wajib dipatuhi di semua halaman & iterasi):
     - Dilarang menaruh *eyebrow/kicker* bernomor monospace kapital di atas judul section (`00 / ABOUT`, `01 / FEATURED PROJECT`, `02 / CAPABILITIES`, `03 / GET IN TOUCH`, `01 / THE CHALLENGE`, dst.) — biarkan judul utama berdiri bersih dan percaya diri.
     - Dilarang menaruh pill status hijau berkedip (`● AVAILABLE FOR WORK`) di sudut Hero atau header.
     - Dilarang menaruh gimmick telemetri sudut seperti koordinat GPS palsu (`6°12'S · 106°50'E`), bar `PORTFOLIO 2026 · LOCATION`, atau label mikro berulang (`ROLE & CRAFT`, `PERAN & KEAHLIAN`).
     - Dilarang membuat kotak placeholder bergaris putus-putus (*dashed box*) bertema "Coming Soon / In Progress" atau menumpuk gradien ungu, kartu seragam tanpa hierarki, dan ikon dekoratif tanpa makna.
     - Utamakan tipografi tegas, ruang kosong lega, dan hirarki alami seperti desain studio manusia.
   - Kode dan Figma (`Final UI`) harus selalu selaras.
4. **Disiplin Bilingual (`ID | EN`):**
   - Dilarang menaruh string teks UI hardcoded atau ternary `locale === 'en' ? ... : ...` di komponen.
   - Semua teks antarmuka wajib melalui `useCopy()` (`src/i18n/en.ts` & `src/i18n/id.ts`); semua teks data proyek wajib bertipe `LocalizedText` dan dibaca via `pick()`.
5. **Disiplin Arsitektur & Pemisahan Lapisan (`docs/ARCHITECTURE.md`):**
   - `src/data/` hanya menyimpan data murni (tanpa JSX/layout).
   - `<ProjectsSection />` membungkus `<ProjectSpotlight />` agar mudah beralih ke `<ProjectCarousel />` di v2.
   - Komponen halaman/section tidak boleh memanggil `fetch('/api/contact')` langsung; wajib melalui `src/lib/contact.ts`.
   - Komponen di `src/components/ui/` tidak boleh mengandung logika domain portofolio.
6. **Gerak, Gulir & Aksesibilitas:**
   - Semua animasi memakai kurva `--ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)` dan **wajib berhenti / tampil statis penuh** saat `prefers-reduced-motion: reduce` aktif.
   - Transisi halaman wajib menggunakan **`opacity` murni** (jangan `transform` pada pembungkus rute agar elemen `fixed`/`sticky` tidak bergeser).
   - Gulir terprogram wajib lewat `scrollToTarget()` di `src/lib/scroll.ts`, bukan `window.scrollTo` atau `scrollIntoView` langsung; gulir ke hash antar-rute memakai `setTimeout`, bukan `requestAnimationFrame`.
   - Target sentuh minimal `44 × 44 px`; tiap input memiliki `<label>`, tiap tombol ikon memiliki `aria-label`, dan alur form + navigasi drawer dapat dioperasikan penuh lewat keyboard.
7. **Keamanan & Secret:**
   - Dilarang menyimpan atau mencetak API key privat (seperti `RESEND_API_KEY`) di file `src/` atau variabel berawalan `VITE_`.
   - Jangan pernah commit `.env`, `node_modules/`, atau `dist/`.

---

## 3. Verifikasi Wajib Sebelum Selesai (Fase Kode — WBS 3+)

Sebelum melaporkan paket kerja kode selesai atau melakukan commit:
1. Jalankan `npm run typecheck`, `npm run lint`, dan `npm run build` — semuanya harus lolos tanpa error baru.
2. Cek tampilan & interaksi di viewport **`360px` (mobile)** dan **`1280px` (desktop)** — pastikan tidak ada horizontal overflow (terutama pada *Giant Display Wordmark*).
3. Uji ganti bahasa **`ID ↔ EN`** pada rute `/` dan `/work/javara-events`.
4. Commit ditulis singkat dan jelas dalam Bahasa Indonesia yang menjelaskan perubahan nyata.
5. Setelah seluruh verifikasi lolos, langsung *stage* hanya file proyek yang relevan (jangan ikutkan file lokal tak terkait), lakukan `git commit`, lalu `git push origin main` agar Vercel otomatis men-deploy versi produksi terbaru.
