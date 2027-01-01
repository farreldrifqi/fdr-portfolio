import type { ExperienceItem, LocalizedText } from '@/lib/types';

export interface ProfileData {
  fullName: string;
  displayName: string;
  monogram: string;
  handle: string;
  email: string;
  location: LocalizedText;
  role: LocalizedText;
  availability: LocalizedText;
  cvUrl: string;
  portraitUrl?: string;
  heroPortraitUrl?: string;
  calUrl?: string;
  links: {
    linkedin: string;
    github?: string;
  };
  facts: Array<{
    label: LocalizedText;
    value: LocalizedText;
    detail: LocalizedText;
  }>;
  experiences: ExperienceItem[];
}

export const PROFILE: ProfileData = {
  fullName: 'Farrel Danendra Rifqi',
  displayName: 'Farrel Danendra',
  monogram: 'FDR.',
  handle: '@farreldanendra',
  email: 'farrelrifqi02@gmail.com',
  location: {
    en: 'Greater Jakarta, Indonesia',
    id: 'Jakarta Raya, Indonesia',
  },
  role: {
    en: 'Front-End & Full-Stack Web Developer',
    id: 'Front-End & Full-Stack Web Developer',
  },
  availability: {
    en: 'Available for Internship & Freelance',
    id: 'Tersedia untuk Magang & Freelance',
  },
  cvUrl: '/CV-Farrel-Danendra-Rifqi.pdf',
  portraitUrl: '/images/farrel-portrait.png',
  // Optional dedicated smart-casual cutout for the Hero architectural terrace (falls back to portraitUrl)
  heroPortraitUrl: undefined,
  // Set your free Cal.com link (e.g. 'https://cal.com/farreldanendra/30min') to enable the live calendar embed automatically
  calUrl: undefined,
  links: {
    linkedin: 'https://www.linkedin.com/in/farreldanendrarifqi',
    github: 'https://github.com/ASAH-A26-CS286/javara-events-web',
  },
  facts: [
    {
      label: { en: 'Background', id: 'Latar Belakang' },
      value: {
        en: 'Visual Design → Information Systems',
        id: 'Desain Visual (DKV) → Sistem Informasi',
      },
      detail: {
        en: 'Universitas Gunadarma · GPA 3.89 / 4.00',
        id: 'Universitas Gunadarma · IPK 3.89 / 4.00',
      },
    },
    {
      label: { en: 'Experience', id: 'Pengalaman' },
      value: {
        en: 'AI Full-Stack Developer Intern',
        id: 'AI Full-Stack Developer (Magang)',
      },
      detail: {
        en: 'Asah led by Dicoding (Aug 2026 – Present)',
        id: 'Asah led by Dicoding (Ags 2026 – Sekarang)',
      },
    },
    {
      label: { en: 'Standard', id: 'Standar Kerja' },
      value: {
        en: 'WCAG AA & Mobile-First Craft',
        id: 'WCAG AA & Mobile-First Craft',
      },
      detail: {
        en: 'Figma Variables → Clean React & TypeScript',
        id: 'Figma Variables → Kode React & TypeScript Rapi',
      },
    },
  ],
  experiences: [
    {
      period: { en: 'Aug 2026 – Present', id: 'Ags 2026 – Sekarang' },
      organization: 'Asah led by Dicoding',
      role: {
        en: 'AI Full-Stack Developer (Intern)',
        id: 'AI Full-Stack Developer (Magang)',
      },
      location: { en: 'Remote', id: 'Jarak Jauh' },
      summary: {
        en: 'Led UI/UX design & Front-End engineering for Javara Events (React, TypeScript, shadcn/ui), translating Figma design systems into production interfaces integrated with REST APIs & AI workflows.',
        id: 'Memimpin desain UI/UX & rekayasa Front-End untuk Javara Events (React, TypeScript, shadcn/ui), menerjemahkan design system Figma ke antarmuka produksi terintegrasi REST API & alur AI.',
      },
    },
    {
      period: { en: 'Aug 2025 – Jan 2026', id: 'Ags 2025 – Jan 2026' },
      organization: 'Asah led by Dicoding',
      role: {
        en: 'Front-End Web & Back-End with AI Cohort',
        id: 'Kohort Front-End Web & Back-End with AI',
      },
      location: { en: 'Indonesia', id: 'Indonesia' },
      summary: {
        en: 'Completed intensive end-to-end web engineering training covering modern JS (ES6+), PWA (Service Workers & Push Notifications), Node.js REST APIs, AWS Cloud, and Generative AI fundamentals.',
        id: 'Menyelesaikan pelatihan intensif web end-to-end mencakup JS modern (ES6+), PWA (Service Workers & Push Notifications), REST API Node.js, dasar Cloud AWS, dan Generative AI.',
      },
    },
    {
      period: { en: 'Aug 2024 – Aug 2028', id: 'Ags 2024 – Ags 2028' },
      organization: 'Universitas Gunadarma',
      role: {
        en: 'B.Sc. in Information Systems (GPA 3.89)',
        id: 'S1 Sistem Informasi (IPK 3.89 / 4.00)',
      },
      location: { en: 'Greater Jakarta, ID', id: 'Jakarta Raya, ID' },
      summary: {
        en: 'Combining software architecture & database fundamentals with prior Visual Communication Design (DKV) training at SMK Citra Negara.',
        id: 'Memadukan fondasi arsitektur perangkat lunak & basis data dengan latar belakang Desain Komunikasi Visual (DKV) dari SMK Citra Negara.',
      },
    },
  ],
};
