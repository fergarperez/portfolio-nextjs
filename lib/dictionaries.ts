import "server-only";

import type es from "@/content/dictionaries/es.json";
import type { Locale } from "@/lib/i18n";

export { hasLocale, locales, type Locale } from "@/lib/i18n";

/** El español es la referencia: si a otro idioma le falta una clave, falla el build. */
export type Dictionary = typeof es;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("@/content/dictionaries/es.json").then((m) => m.default),
  en: () => import("@/content/dictionaries/en.json").then((m) => m.default),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
