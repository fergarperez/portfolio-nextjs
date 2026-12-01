import type { Localized } from "@/lib/i18n";

/**
 * Multimedia de un proyecto. Los archivos viven en `public/projects/{slug}/`.
 * Siempre con `width`/`height` reales: reservan el hueco y evitan saltos de maquetación.
 */
export type Media =
  | {
      type: "image";
      src: string;
      width: number;
      height: number;
      alt: Localized;
    }
  | {
      type: "video";
      /** MP4 (obligatorio) y, opcionalmente, WebM. Cortos, sin audio. */
      src: string;
      srcWebm?: string;
      /** Imagen que se ve antes de cargar y con `prefers-reduced-motion`. */
      poster: string;
      width: number;
      height: number;
      alt: Localized;
    };

const dir = (slug: string) => `/projects/${slug}`;

export const image = (
  slug: string,
  file: string,
  size: [width: number, height: number],
  alt: Localized,
): Media => ({
  type: "image",
  src: `${dir(slug)}/${file}`,
  width: size[0],
  height: size[1],
  alt,
});
