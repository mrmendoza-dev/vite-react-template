/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API origin, only when it differs from the site. See .env.example. */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
