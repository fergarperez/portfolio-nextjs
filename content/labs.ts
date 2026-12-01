import type { Media } from "@/content/media";
import type { Localized } from "@/lib/i18n";

export type LabProject = {
  slug: string;
  name: string;
  description: Localized;
  /** Solo tecnologías presentes en el código del repositorio. */
  stack: string[];
  /** `null` mientras no se confirme la URL pública. */
  repoUrl: string | null;
  /** `null` mientras no se confirme la URL de la demo desplegada. */
  demoUrl: string | null;
  /** Miniatura de la tarjeta; sin ella la tarjeta no muestra imagen. */
  cover?: Media;
};

// Proyectos demostrables, secundarios a los tres SaaS: sin case study propio.
// PENDIENTE: confirmar URLs de repo y de demo de cada uno.
export const labs: LabProject[] = [
  {
    slug: "sub-tracker",
    name: "SubTracker",
    description: {
      es: "Control de suscripciones recurrentes: dashboard de gasto mensual y anual, y aviso por email antes de cada cobro mediante un cron diario.",
      en: "Recurring subscription tracker: monthly and yearly spend dashboard, and an email reminder before each charge via a daily cron.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "Neon",
      "Clerk",
      "Resend",
      "Zod",
      "Vitest",
    ],
    repoUrl: "https://github.com/fergarperez/subtracker",
    demoUrl: null,
  },
  {
    slug: "excalidraw-mini",
    name: "Excalidraw Mini",
    description: {
      es: "Pizarra de dibujo en tiempo real con un servidor de WebSockets que sincroniza los trazos entre clientes.",
      en: "Real-time drawing board with a WebSocket server that syncs strokes between clients.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Socket.IO", "Express"],
    repoUrl: "https://github.com/fergarperez/excalidraw-mini",
    demoUrl: null,
  },
  {
    slug: "youtube-video-downloader",
    name: "YouTube Video Downloader",
    description: {
      es: "Aplicación web para descargar vídeos en MP4 con la mejor calidad disponible; las descargas se procesan en segundo plano.",
      en: "Web app to download videos as MP4 in the best available quality; downloads run in the background.",
    },
    stack: ["Python", "Flask", "yt-dlp"],
    repoUrl: "https://github.com/fergarperez/youtube-video-downloader",
    demoUrl: null,
  },
];
