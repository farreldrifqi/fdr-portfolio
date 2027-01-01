/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_MOCK?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
