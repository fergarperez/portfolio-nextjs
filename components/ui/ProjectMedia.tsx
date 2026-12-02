import Image from "next/image";
import type { Media } from "@/content/media";
import type { Locale } from "@/lib/i18n";
import { VideoPlayer } from "./VideoPlayer";

/**
 * Imagen o vídeo de un proyecto dentro de un marco del sistema de diseño.
 * Por defecto el marco respeta la proporción original (sin recortes); con `ratio`
 * se fuerza una proporción fija y la imagen se recorta desde arriba.
 */
export function ProjectMedia({
  media,
  lang,
  ratio,
  sizes = "(min-width: 1024px) 60vw, 100vw",
  priority = false,
  className = "",
}: {
  media: Media;
  lang: Locale;
  /** p. ej. `"16 / 10"`. Sin valor, usa la proporción del archivo. */
  ratio?: string;
  sizes?: string;
  /** Primera imagen visible de la página: se carga ya y con prioridad alta. */
  priority?: boolean;
  className?: string;
}) {
  const alt = media.alt[lang];
  const aspectRatio = ratio ?? `${media.width} / ${media.height}`;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-line bg-ink-800 ${className}`}
      style={{ aspectRatio }}
    >
      {media.type === "image" ? (
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={alt}
          sizes={sizes}
          quality={90}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="size-full object-cover object-top"
        />
      ) : (
        <VideoPlayer media={media} alt={alt} lang={lang} />
      )}
    </div>
  );
}
