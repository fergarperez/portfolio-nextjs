"use client";

import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/media";
import type { Locale } from "@/lib/i18n";

type VideoMedia = Extract<Media, { type: "video" }>;

const labels = {
  es: { play: "Reproducir vídeo", pause: "Pausar vídeo" },
  en: { play: "Play video", pause: "Pause video" },
} as const;

/**
 * Vídeo corto en bucle. No descarga nada hasta entrar en pantalla y no se
 * reproduce solo con `prefers-reduced-motion`. Antes de cargar, y sin JS,
 * se ve el póster.
 */
export function VideoPlayer({
  media,
  alt,
  lang,
}: {
  media: VideoMedia;
  alt: string;
  lang: Locale;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return; // se queda el póster; el usuario decide con el botón

    // Reproduce solo mientras es visible; pausa al salir (ahorra CPU y datos).
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "auto";
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const t = labels[lang];

  return (
    <div className="relative size-full">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={media.poster}
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover object-top"
      >
        {media.srcWebm && <source src={media.srcWebm} type="video/webm" />}
        <source src={media.src} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.pause : t.play}
        className="absolute right-3 bottom-3 grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-ink-950/70 text-fg backdrop-blur transition-colors hover:bg-ink-950"
      >
        <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
      </button>
    </div>
  );
}
