/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the LifePass backend, e.g. https://api.lifepass.health */
  readonly VITE_API_BASE_URL?: string;
  /** 'false' switches the app from the mock adapter to the real HTTP adapter. */
  readonly VITE_USE_MOCK?: string;
  /** '1' makes the mock adapter reject every request, to exercise error states. */
  readonly VITE_MOCK_FAIL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
