import type { Project } from '@/lib/types';

export const PROJECTS: Project[] = [
  {
    slug: 'javara-events',
    index: '01',
    featured: true,
    title: 'Javara Events',
    publicTitle: 'Javara Culture',
    subtitle: {
      en: 'Event Management & AI-Powered Promotional Content Platform',
      id: 'Platform Manajemen Event & Generator Konten Promosi Berbasis AI',
    },
    year: '2026',
    timeline: {
      en: 'Nov – Dec 2026',
      id: 'Nov – Des 2026',
    },
    role: {
      en: 'UI/UX Designer & Front-End PIC',
      id: 'Desainer UI/UX & PIC Front-End',
    },
    context: {
      en: 'Capstone Asah 2026 — Dicoding × GoTo (Team A26-CS286)',
      id: 'Capstone Asah 2026 — Dicoding × GoTo (Tim A26-CS286)',
    },
    categories: ['ui-ux', 'frontend'],
    summary: {
      en: 'Designed and engineered the bilingual participant portal and full admin workspace for Javara—featuring 2-step registration, digital check-in passes, an AI Promo Studio (4:5 & 9:16), and a sentiment analytics dashboard.',
      id: 'Merancang dan membangun portal peserta bilingual serta panel admin lengkap untuk Javara—mencakup pendaftaran 2 langkah, tiket check-in digital, Studio Promosi AI (4:5 & 9:16), dan dashboard analitik sentimen.',
    },
    techStack: [
      'Vite 8',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Radix UI',
      'shadcn/ui',
      'Lenis',
      'Recharts',
    ],
    links: {
      live: 'https://asah-a26-cs286.web.app',
      repo: 'https://github.com/ASAH-A26-CS286/javara-events-web',
    },
    media: {
      desktopCover: '/images/work/javara-portal.png',
      coverAlt: {
        en: 'Javara Events web application across Participant Portal, Event Catalog, and Admin Analytics Dashboard',
        id: 'Aplikasi web Javara Events pada Portal Peserta, Katalog Event, dan Dashboard Analitik Admin',
      },
      gallery: [
        {
          id: 'participant-portal',
          src: '/images/work/javara-portal.png',
          title: {
            en: 'Bilingual Participant Portal (ID | EN)',
            id: 'Portal Peserta Bilingual (ID | EN)',
          },
          caption: {
            en: 'Artisan editorial landing with 3-phase floating navbar, spice hero photography, bilingual switcher, and Tanya Javara AI chat.',
            id: 'Beranda editorial artisan dengan floating navbar 3 fase, fotografi rempah, pengalih bahasa ID/EN, dan asisten Tanya Javara.',
          },
          variant: 'desktop',
        },
        {
          id: 'event-catalog',
          src: '/images/work/javara-catalog.png',
          title: {
            en: 'Event Catalog & Theme Filters',
            id: 'Katalog Event & Filter Tema',
          },
          caption: {
            en: 'Theme-filtered event cards with live seat quotas, category tags, and accessible mobile-first card hierarchy.',
            id: 'Kartu event berfilter tema dengan indikator kuota kursi, label kategori, dan hierarki kartu mobile-first.',
          },
          variant: 'desktop',
        },
        {
          id: 'event-detail',
          src: '/images/work/javara-detail.png',
          title: {
            en: 'Event Detail & Schedule Breakdown',
            id: 'Detail Event & Jadwal Kegiatan',
          },
          caption: {
            en: 'Structured event overview featuring venue details, mentor profiles, tabbed agenda, and sticky registration CTA.',
            id: 'Halaman rincian event terstruktur dengan info lokasi, profil pemandu, tab jadwal, dan tombol pendaftaran.',
          },
          variant: 'desktop',
        },
        {
          id: 'registration-flow',
          src: '/images/work/javara-register.png',
          title: {
            en: '2-Step Participant Registration',
            id: 'Form Pendaftaran 2 Langkah',
          },
          caption: {
            en: 'Guided 2-step form with inline field validation, live remaining seats summary, and optional Telegram reminder opt-in.',
            id: 'Form pendaftaran 2 langkah dengan validasi per kolom, ringkasan sisa kursi, dan opsi pengingat Telegram.',
          },
          variant: 'desktop',
        },
        {
          id: 'ai-promo-studio',
          src: '/images/work/javara-promo.jpg',
          title: {
            en: 'AI Promo Studio (4:5 & 9:16 Posters)',
            id: 'Studio Promosi AI (Poster 4:5 & 9:16)',
          },
          caption: {
            en: 'Automated Instagram Feed (4:5) and Story/Reels (9:16) AI poster preview with 1-click PNG export inside the admin workspace.',
            id: 'Pratinjau otomatis poster AI Feed Instagram (4:5) dan Story/Reels (9:16) siap unduh PNG 1-klik di ruang kerja admin.',
          },
          variant: 'desktop',
        },
        {
          id: 'admin-events',
          src: '/images/work/javara-admin-events.png',
          title: {
            en: 'Admin Event Management & Quotas',
            id: 'Panel Admin Kelola Event & Kuota',
          },
          caption: {
            en: 'Organizer workspace with live fill-rate KPIs, status badges, and slide-over event CRUD editor.',
            id: 'Ruang kerja penyelenggara berisi KPI keterisian kursi, status publikasi, dan editor CRUD event slide-over.',
          },
          variant: 'desktop',
        },
        {
          id: 'admin-attendees',
          src: '/images/work/javara-admin-attendees.png',
          title: {
            en: 'Attendance Check-In & 1-Click CSV',
            id: 'Presensi Peserta & Ekspor CSV 1-Klik',
          },
          caption: {
            en: 'Real-time check-in tracking, Telegram opt-in status, participant filters, and instant attendance CSV download.',
            id: 'Pelacakan kehadiran real-time, status tautan Telegram, filter peserta, dan unduh daftar hadir CSV instan.',
          },
          variant: 'desktop',
        },
        {
          id: 'admin-dashboard',
          src: '/images/work/javara-dashboard.png',
          title: {
            en: 'Analytics & AI Sentiment Dashboard',
            id: 'Dashboard Analitik & Sentimen AI',
          },
          caption: {
            en: 'Multi-dimensional filters paired with Fill Rate, Attendance, Achievement, and Positive Feedback KPI analytics.',
            id: 'Filter multi-dimensi dipadukan dengan analitik KPI Fill Rate, Attendance, Achievement, dan Sentimen Positif.',
          },
          variant: 'desktop',
        },
      ],
    },
    caseStudy: {
      challenge: {
        en: 'Javara hosts culinary and cultural events at its Kemang flagship store and partner venues, relying primarily on Instagram posts. Without a centralized platform, registrations and attendance were tracked manually, promotional visuals were produced by hand, and participant questions had to be answered individually.',
        id: 'Javara rutin mengadakan event kuliner dan budaya di flagship store Kemang maupun lokasi mitra dengan promosi utama lewat Instagram. Tanpa sistem terpadu, pendaftaran dan kehadiran dicatat manual, materi promosi dibuat satu per satu, dan pertanyaan peserta dijawab admin secara manual.',
      },
      designDecisions: {
        en: 'Translated Javara’s artisan identity directly from Figma Variables into Tailwind CSS v4 @theme tokens (warm cream canvas, earthy spice accents), pairing Lora Variable for display headings with Plus Jakarta Sans Variable for clean legibility. Every text & control state was verified against WCAG AA (≥ 4.5:1) across 360px, 768px, and 1280px breakpoints.',
        id: 'Menerjemahkan identitas artisan Javara langsung dari Figma Variables ke token @theme Tailwind CSS v4 (kanvas krem hangat dan aksen rempah), memadukan Lora Variable untuk judul dengan Plus Jakarta Sans Variable untuk keterbacaan optimal. Seluruh warna teks dan kontrol diverifikasi lolos kontras WCAG AA (≥ 4.5:1) pada breakpoint 360px, 768px, dan 1280px.',
      },
      engineeringHighlights: [
        {
          title: {
            en: 'Clean Layered SPA & Contract Abstraction',
            id: 'Arsitektur SPA Berlapis & Abstraksi Kontrak API',
          },
          description: {
            en: 'Isolated all data access behind feature modules in src/lib/ with seamless dummy/API switching and uniform loading, error, and retry states via a custom useAsync hook.',
            id: 'Memisahkan seluruh akses data di balik modul fitur pada src/lib/ dengan perpindahan mulus antara mode dummy/API serta state loading, galat, dan coba lagi yang seragam lewat hook useAsync.',
          },
        },
        {
          title: {
            en: 'Bilingual Participant Flow & Digital Pass',
            id: 'Alur Peserta Bilingual & Tiket Digital',
          },
          description: {
            en: 'Built a type-safe ID/EN dictionary powering the landing page, event detail tabs, 2-step registration with field-level validation, digital check-in ticket, and Tanya Javara chatbot widget.',
            id: 'Membangun kamus teks ID/EN yang type-safe untuk beranda, tab detail event, form pendaftaran 2 langkah dengan validasi per kolom, kartu tiket digital, serta widget chatbot Tanya Javara.',
          },
        },
        {
          title: {
            en: 'AI Promo Studio & Sentiment Analytics UI',
            id: 'Antarmuka Studio Promosi AI & Analitik Sentimen',
          },
          description: {
            en: 'Crafted an interactive admin workspace featuring 4:5 and 9:16 AI poster previews with micro 3D tilt and Lightbox, caption editing, 1-click CSV attendance export, and Recharts KPI dashboards.',
            id: 'Membangun ruang kerja admin interaktif berisi pratinjau poster AI 4:5 dan 9:16 dengan micro 3D tilt dan Lightbox, penyuntingan caption, ekspor daftar hadir CSV 1-klik, dan dashboard KPI Recharts.',
          },
        },
        {
          title: {
            en: 'Accessible Motion & Fixed-Element Safety',
            id: 'Gerak Aksesibel & Keamanan Elemen Fixed',
          },
          description: {
            en: 'Used pure-opacity page transitions (avoiding transform traps on fixed elements), centralized Lenis smooth scrolling, shimmer skeletons, and full prefers-reduced-motion support.',
            id: 'Menggunakan transisi halaman opacity murni (mencegah pergeseran elemen fixed), gulir halus Lenis terpusat, skeleton shimmer, dan dukungan penuh prefers-reduced-motion.',
          },
        },
      ],
      outcome: {
        en: 'Delivered a live, responsive production front-end deployed on Firebase Hosting and integrated with Express/PostgreSQL and FastAPI AI services—demonstrating end-to-end design-to-code ownership.',
        id: 'Menghasilkan front-end produksi responsif yang live di Firebase Hosting serta terintegrasi dengan layanan Express/PostgreSQL dan FastAPI AI—membuktikan kepemilikan penuh dari desain Figma hingga kode produksi.',
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
