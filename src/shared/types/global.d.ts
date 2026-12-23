import "i18next";
import type { defaultNS, TTranslationResources } from "../i18n/resources";

/* eslint-disable @typescript-eslint/naming-convention */

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: TTranslationResources;
    enableSelector: true;
  }
}

declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

/* eslint-enable @typescript-eslint/naming-convention */

export {};
