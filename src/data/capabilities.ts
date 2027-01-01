import type { Capability } from '@/lib/types';

export const CAPABILITIES: Capability[] = [
  {
    index: '01',
    title: {
      en: 'Front-End Engineering',
      id: 'Rekayasa Front-End',
    },
    summary: {
      en: 'React 19 · TypeScript · Vite · Tailwind CSS v4 · PWA',
      id: 'React 19 · TypeScript · Vite · Tailwind CSS v4 · PWA',
    },
    description: {
      en: 'Building fast, type-safe single-page applications with modular component architecture, predictable async states, and maintainable CSS token systems.',
      id: 'Membangun aplikasi web cepat dan type-safe dengan arsitektur komponen modular, pengelolaan state asinkron yang rapi, dan sistem token CSS yang mudah dirawat.',
    },
    tools: ['React 19', 'TypeScript', 'Vite 8', 'React Router v7', 'Redux Toolkit', 'Tailwind CSS v4', 'PWA'],
  },
  {
    index: '02',
    title: {
      en: 'UI/UX & Design Systems',
      id: 'Desain UI/UX & Design System',
    },
    summary: {
      en: 'Figma Variables · shadcn/ui · Radix UI · WCAG AA · Mobile-First',
      id: 'Figma Variables · shadcn/ui · Radix UI · WCAG AA · Mobile-First',
    },
    description: {
      en: 'Bridging Visual Communication Design with UI engineering—crafting reusable Figma variable collections, component libraries, and accessible mobile-first layouts.',
      id: 'Menjembatani Desain Komunikasi Visual dengan rekayasa UI—merancang koleksi Figma Variables, pustaka komponen reusable, dan layout mobile-first yang aksesibel.',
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
      en: 'Node.js · Express · Prisma · Go · PostgreSQL · Vercel Functions',
      id: 'Node.js · Express · Prisma · Go · PostgreSQL · Vercel Functions',
    },
    description: {
      en: 'Developing clean RESTful APIs, relational data models, and lightweight serverless endpoints for email delivery, validation, and seamless front-end integration.',
      id: 'Mengembangkan RESTful API yang bersih, pemodelan data relasional, serta endpoint serverless ringan untuk pengiriman email, validasi, dan integrasi front-end yang mulus.',
    },
    tools: ['Node.js', 'Express.js', 'Prisma ORM', 'Go', 'PostgreSQL', 'MySQL', 'Vercel Serverless'],
  },
  {
    index: '04',
    title: {
      en: 'Creative Motion & Delivery',
      id: 'Gerak Kreatif & Pengiriman Produksi',
    },
    summary: {
      en: 'Lenis · Micro-interactions · SEO · Core Web Vitals · GitHub CI/CD',
      id: 'Lenis · Interaksi Mikro · SEO · Core Web Vitals · GitHub CI/CD',
    },
    description: {
      en: 'Adding purposeful editorial scroll choreography and tactile micro-interactions while protecting performance, SEO metadata, and reduced-motion accessibility.',
      id: 'Menghadirkan koreografi gulir editorial dan interaksi mikro yang bermakna sambil menjaga performa, metadata SEO, dan aksesibilitas reduced-motion.',
    },
    tools: ['Lenis Smooth Scroll', 'Oxlint', 'Prettier', 'GitHub Actions', 'Docker', 'Firebase / Vercel'],
  },
];
