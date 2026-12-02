// Constantes compartidas por el proxy, el servidor y el cliente. Sin dependencias.

export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

export type Localized<T = string> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/**
 * Elige el idioma a partir de la cabecera `Accept-Language`.
 * Respeta los pesos `q` y compara solo el subtag principal (`es-AR` → `es`).
 */
export function matchLocale(header: string | null): Locale {
  if (!header) return defaultLocale;

  const preferred = header
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return {
        language: tag.trim().toLowerCase().split("-")[0],
        quality: q ? Number(q.slice(2)) : 1,
      };
    })
    .filter(({ quality }) => quality > 0)
    // `sort` es estable: a igual peso manda el orden de la cabecera.
    .sort((a, b) => b.quality - a.quality);

  for (const { language } of preferred) {
    if (hasLocale(language)) return language;
  }

  return defaultLocale;
}
