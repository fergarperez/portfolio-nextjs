import { image, type Media } from "@/content/media";
import type { Localized } from "@/lib/i18n";

export type Plan = {
  name: Localized;
  /** Precio mensual en euros; `0` = gratis, `null` = a medida. */
  monthlyPrice: number | null;
  /** Límite o cuota incluida, si es pública. */
  allowance?: Localized;
};

export type Metric = {
  value: Localized;
  label: Localized;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  url: string;
  /** Año de lanzamiento. */
  year: number;
  tagline: Localized;
  description: Localized;
  features: Localized<string[]>;
  plans: Plan[];
  /** Vacío mientras no se confirme el stack de cada producto. */
  stack: string[];
  /** `null` mientras no se confirme que el repositorio es público. */
  repoUrl: string | null;
  /** Solo cifras ya publicadas en la web del producto. Nunca estimaciones. */
  metrics: Metric[];
  /** Portada: hero del case study, preview de Work y OG. */
  cover?: Media;
  /** Capturas adicionales del case study. */
  gallery?: Media[];
};

const same = (value: string): Localized => ({ es: value, en: value });

const free = same("Free");

// PENDIENTE: los años son provisionales hasta confirmar las fechas de lanzamiento.
export const projects: Project[] = [
  {
    slug: "capystudy",
    index: "01",
    name: "CapyStudy",
    url: "https://capystudy.com",
    year: 2025,
    tagline: {
      es: "Convierte apuntes en material de estudio con IA.",
      en: "Turns class notes into study material with AI.",
    },
    description: {
      es: "Convierte apuntes y diapositivas en resúmenes, tests, preguntas abiertas corregidas por IA y flashcards 3D, con rachas y un ranking: CapyLeague.",
      en: "Turns notes and slides into summaries, quizzes, AI-graded open questions and 3D flashcards, with streaks and a leaderboard: CapyLeague.",
    },
    features: {
      es: [
        "Resúmenes y tests",
        "Preguntas abiertas corregidas por IA",
        "Flashcards 3D",
        "Rachas y ranking (CapyLeague)",
      ],
      en: [
        "Summaries and quizzes",
        "AI-graded open questions",
        "3D flashcards",
        "Streaks and leaderboard (CapyLeague)",
      ],
    },
    plans: [
      {
        name: free,
        monthlyPrice: 0,
        allowance: { es: "2 documentos al mes", en: "2 documents per month" },
      },
      { name: { es: "Estudiante", en: "Student" }, monthlyPrice: 4.99 },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Neon",
      "Clerk",
      "Stripe",
      "OpenAI",
      "Zod",
    ],
    repoUrl: null,
    cover: image("capystudy", "cover.webp", [1919, 912], {
      es: "Panel «Tus apuntes» de CapyStudy con el cupo mensual, la zona para subir un PDF y un apunte ya generado.",
      en: "CapyStudy “Your notes” dashboard with the monthly quota, the PDF upload area and an already generated note.",
    }),
    gallery: [
      image("capystudy", "shot-01.webp", [1185, 653], {
        es: "Página de inicio de CapyStudy: «Convierte tus apuntes en material de estudio en segundos», con una tarjeta de ejemplo con resumen, test y flashcard.",
        en: "CapyStudy landing page: “Turn your notes into study material in seconds”, with a sample card showing a summary, a quiz and a flashcard.",
      }),
    ],
    metrics: [
      {
        value: same("+100"),
        label: { es: "estudiantes activos", en: "active students" },
      },
      {
        value: { es: "+1.000", en: "1,000+" },
        label: { es: "exámenes", en: "exams" },
      },
      {
        value: { es: "4,9/5", en: "4.9/5" },
        label: { es: "valoración", en: "rating" },
      },
    ],
  },
  {
    slug: "fitcv",
    index: "02",
    name: "FitCV",
    url: "https://fitcv.tech",
    year: 2025,
    tagline: {
      es: "Análisis ATS de currículums con IA en 30 segundos.",
      en: "AI-powered ATS résumé analysis in 30 seconds.",
    },
    description: {
      es: "Analiza la compatibilidad de un currículum con los sistemas ATS: puntuación, keywords que faltan y acciones priorizadas. Sin registro, y el CV se borra al terminar.",
      en: "Checks how well a résumé works with applicant tracking systems: score, missing keywords and prioritised actions. No sign-up, and the résumé is deleted afterwards.",
    },
    features: {
      es: [
        "Puntuación de compatibilidad",
        "Keywords que faltan",
        "Acciones priorizadas",
        "Sin registro y con borrado del CV",
      ],
      en: [
        "Compatibility score",
        "Missing keywords",
        "Prioritised actions",
        "No sign-up, résumé deleted afterwards",
      ],
    },
    plans: [
      {
        name: free,
        monthlyPrice: 0,
        allowance: { es: "3 análisis al mes", en: "3 analyses per month" },
      },
      { name: same("Premium"), monthlyPrice: 9 },
      { name: same("Premium Pro"), monthlyPrice: 19 },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Neon",
      "Clerk",
      "Stripe",
      "OpenAI",
      "Resend",
      "Framer Motion",
    ],
    repoUrl: null,
    cover: image("fitcv", "cover.webp", [1259, 675], {
      es: "Página de inicio de FitCV con el formulario para subir el CV en PDF y pegar la oferta de trabajo.",
      en: "FitCV landing page with the form to upload a PDF résumé and paste the job posting.",
    }),
    metrics: [],
  },
  {
    slug: "reviewreply",
    index: "03",
    name: "ReviewReply",
    url: "https://reviewreply.es",
    year: 2026,
    tagline: {
      es: "Respuestas a reseñas de Google con IA.",
      en: "AI-written replies to Google reviews.",
    },
    description: {
      es: "Genera respuestas a reseñas de Google de hasta 400 caracteres, en cuatro tonos y con análisis de sentimiento. Gestiona varios negocios y tiene extensión de Chrome.",
      en: "Generates replies to Google reviews of up to 400 characters, in four tones and with sentiment analysis. Handles multiple businesses and has a Chrome extension.",
    },
    features: {
      es: [
        "4 tonos de respuesta",
        "Análisis de sentimiento",
        "Varios negocios",
        "Extensión de Chrome",
      ],
      en: [
        "4 reply tones",
        "Sentiment analysis",
        "Multiple businesses",
        "Chrome extension",
      ],
    },
    plans: [
      {
        name: free,
        monthlyPrice: 0,
        allowance: { es: "10 créditos", en: "10 credits" },
      },
      { name: same("Starter"), monthlyPrice: 9 },
      { name: same("Growth"), monthlyPrice: 29 },
      { name: same("Agency"), monthlyPrice: null },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "Clerk",
      "Stripe",
      "OpenAI",
      "Chrome Extension",
    ],
    repoUrl: null,
    cover: image("reviewreply", "cover.webp", [1313, 731], {
      es: "Panel de ReviewReply con la calificación de la reseña, el tono de respuesta y el texto de la reseña.",
      en: "ReviewReply dashboard with the review rating, the reply tone and the review text.",
    }),
    gallery: [
      image("reviewreply", "shot-01.webp", [1415, 671], {
        es: "Página de inicio de ReviewReply con una demostración de respuesta generada para una reseña.",
        en: "ReviewReply landing page with a demo of a reply generated for a review.",
      }),
    ],
    metrics: [],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
