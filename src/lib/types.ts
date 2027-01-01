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

export interface ProjectGalleryItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  variant: 'desktop' | 'mobile';
  src?: string;
}

export interface Project {
  slug: string;
  index: string;
  featured: boolean;
  title: string;
  publicTitle?: string;
  subtitle: LocalizedText;
  year: string;
  timeline: LocalizedText;
  role: LocalizedText;
  context: LocalizedText;
  categories: ProjectCategory[];
  summary: LocalizedText;
  techStack: string[];
  links: {
    live?: string;
    repo?: string;
    figma?: string;
  };
  media: {
    desktopCover?: string;
    mobileCover?: string;
    coverAlt: LocalizedText;
    gallery: ProjectGalleryItem[];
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

export interface ExperienceItem {
  period: LocalizedText;
  organization: string;
  role: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
}

export type ContactTopic = 'internship' | 'freelance';

export interface ContactPayload {
  topic: ContactTopic;
  name: string;
  email: string;
  message: string;
  /** Honeypot field — harus selalu kosong oleh pengunjung manusia */
  website?: string;
}

export interface ContactResponse {
  ok: boolean;
  message: string;
  code?: 'VALIDATION_ERROR' | 'RATE_LIMITED' | 'PROVIDER_ERROR';
}
