import type { Capability } from '@/lib/types';

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: {
      en: 'Front-End Engineering',
      id: 'Rekayasa Front-End',
    },
    summary: {
      en: 'Modular, type-safe SPAs & predictable async UI state',
      id: 'SPA modular, type-safe & state antarmuka yang terprediksi',
    },
    description: {
      en: 'Building fast, type-safe single-page applications with modular component architecture, predictable async states, and maintainable CSS token systems.',
      id: 'Membangun aplikasi web cepat dan type-safe dengan arsitektur komponen modular, pengelolaan state asinkron yang rapi, dan sistem token CSS yang mudah dirawat.',
    },
    proof: {
      en: 'Applied in Javara Events Portal, Admin Workspace & FDR. Portfolio',
      id: 'Diterapkan di Portal & Admin Javara Events serta Portofolio FDR.',
    },
    tools: [
      'React 19',
      'TypeScript',
      'Vite 8',
      'React Router v7',
      'Redux Toolkit',
      'Tailwind CSS v4',
      'PWA',
    ],
  },
  {
    index: '02',
    title: {
      en: 'UI/UX & Design Systems',
      id: 'Desain UI/UX & Design System',
    },
    summary: {
      en: 'Figma Variables mapped 1:1 to WCAG AA mobile-first code',
      id: 'Figma Variables dipetakan 1:1 ke kode mobile-first WCAG AA',
    },
    description: {
      en: 'Bridging Visual Communication Design with UI engineering—crafting reusable Figma variable collections, component libraries, and accessible mobile-first layouts.',
      id: 'Menjembatani Desain Komunikasi Visual dengan rekayasa UI—merancang koleksi Figma Variables, pustaka komponen reusable, dan layout mobile-first yang aksesibel.',
    },
    proof: {
      en: 'Figma Variables → @theme Tailwind v4 tokens (360px–1920px)',
      id: 'Figma Variables → token @theme Tailwind v4 (360px–1920px)',
    },
    tools: ['Figma', 'Design Tokens', 'Radix UI', 'shadcn/ui', 'WCAG AA', 'Responsive 360–1440px'],
  },
  {
    index: '03',
    title: {
      en: 'Full-Stack & Serverless Web',
      id: 'Web Full-Stack & Serverless',
    },
    summary: {
      en: 'Clean REST APIs, relational schemas & serverless endpoints',
      id: 'REST API bersih, skema relasional & endpoint serverless',
    },
    description: {
      en: 'Developing clean RESTful APIs, relational data models, and lightweight serverless endpoints for email delivery, validation, and seamless front-end integration.',
      id: 'Mengembangkan RESTful API yang bersih, pemodelan data relasional, serta endpoint serverless ringan untuk pengiriman email, validasi, dan integrasi front-end yang mulus.',
    },
    proof: {
      en: 'Powers POST /api/contact with rate limiting, honeypot & Resend',
      id: 'Menjalankan POST /api/contact lengkap dengan rate limit, honeypot & Resend',
    },
    tools: [
      'Node.js',
      'Express.js',
      'Prisma ORM',
      'Go',
      'PostgreSQL',
      'MySQL',
      'Vercel Serverless',
    ],
  },
  {
    index: '04',
    title: {
      en: 'Creative Motion & Delivery',
      id: 'Gerak Kreatif & Pengiriman Produksi',
    },
    summary: {
      en: 'Editorial scroll choreography with strict accessibility gates',
      id: 'Koreografi gulir editorial dengan standar aksesibilitas ketat',
    },
    description: {
      en: 'Adding purposeful editorial scroll choreography and tactile micro-interactions while protecting performance, SEO metadata, and reduced-motion accessibility.',
      id: 'Menghadirkan koreografi gulir editorial dan interaksi mikro yang bermakna sambil menjaga performa, metadata SEO, dan aksesibilitas reduced-motion.',
    },
    proof: {
      en: 'Native CSS view-timeline parallax, Lenis & zero-error CI delivery',
      id: 'Parallax CSS view-timeline natif, Lenis & pengiriman CI nol error',
    },
    tools: ['Lenis Smooth Scroll', 'Oxlint', 'Prettier', 'GitHub Actions', 'Docker', 'Firebase / Vercel'],
  },
];
