import type { Localized } from "@/lib/i18n";

export type Decision = {
  title: Localized;
  why: Localized;
  /** Solo cuando el propio código o su documentación deja constancia de la alternativa. */
  discarded?: Localized;
};

export type CaseStudy = {
  role: Localized;
  problem: Localized;
  approach: Localized;
  decisions: Decision[];
  business: Localized;
  status: Localized;
  different: Localized<string[]>;
};

// PENDIENTE (nº 1 del plan): redactado a partir del código y la documentación de cada
// repositorio. Revisar con el autor antes de publicar.
export const caseStudies: Record<string, CaseStudy> = {
  capystudy: {
    role: {
      es: "Diseño, desarrollo, pagos y despliegue",
      en: "Design, development, payments and deployment",
    },
    problem: {
      es: "Estudiar con apuntes y diapositivas en PDF es pasivo: hay que leerlos, resumirlos y inventarse las preguntas para comprobar si se han entendido.",
      en: "Studying from notes and slide PDFs is passive: you have to read them, summarise them and invent your own questions to check you understood.",
    },
    approach: {
      es: "El estudiante sube un PDF y la app extrae el texto y genera resúmenes, tests, preguntas abiertas corregidas por IA y flashcards. Rachas y un ranking semanal (CapyLeague) dan motivo para volver.",
      en: "Students upload a PDF and the app extracts the text and generates summaries, quizzes, AI-graded open questions and flashcards. Streaks and a weekly leaderboard (CapyLeague) give a reason to come back.",
    },
    decisions: [
      {
        title: {
          es: "Salidas estructuradas con un único esquema Zod",
          en: "Structured outputs from a single Zod schema",
        },
        why: {
          es: "El mismo esquema fuerza el formato de la respuesta de OpenAI y tipa lo que se inserta en la base de datos. La salida del modelo nunca llega a Prisma sin validar. El modo estricto exige campos requeridos, así que los opcionales son `nullable`.",
          en: "The same schema constrains OpenAI's response and types what is written to the database, so model output never reaches Prisma unvalidated. Strict mode requires every field, so optional ones are `nullable`.",
        },
      },
      {
        title: {
          es: "Límite de uso respaldado por la propia base de datos",
          en: "Rate limiting backed by the database itself",
        },
        why: {
          es: "Cada acción de IA combina un cooldown (frena los clics repetidos) con un tope en ventana deslizante (frena el gasto sostenido de OpenAI). Se apoya en Neon, sin añadir infraestructura.",
          en: "Each AI action combines a cooldown (stops repeated clicks) with a sliding-window cap (stops sustained OpenAI spend). It runs on Neon, with no extra infrastructure.",
        },
        discarded: {
          es: "Un servicio externo de rate limiting.",
          en: "An external rate-limiting service.",
        },
      },
      {
        title: {
          es: "Cupo gratuito mensual anclado a Europe/Madrid",
          en: "Monthly free quota anchored to Europe/Madrid",
        },
        why: {
          es: "El plan gratuito permite 2 documentos nuevos al mes. El mes natural usa la misma zona horaria que las rachas y la semana del ranking, así que «este mes» significa lo mismo en toda la app. Generar más sobre un apunte ya subido no consume cupo, porque reutiliza el texto extraído.",
          en: "The free plan allows 2 new documents per month. The calendar month uses the same time zone as streaks and the leaderboard week, so “this month” means the same everywhere. Generating more from an existing note doesn't use quota, because it reuses the extracted text.",
        },
      },
      {
        title: {
          es: "Tope de texto por documento",
          en: "Per-document text cap",
        },
        why: {
          es: "El texto extraído se limita a 48.000 caracteres (unos 12.000 tokens) para resolverlo en una sola llamada. Si se recorta, se avisa al usuario. Un PDF escaneado sin texto devuelve un error claro en lugar de una generación vacía.",
          en: "Extracted text is capped at 48,000 characters (about 12,000 tokens) so it fits in a single call. If it is trimmed, the user is told. A scanned PDF with no text returns a clear error instead of an empty generation.",
        },
      },
    ],
    business: {
      es: "Plan gratuito (2 documentos al mes) y plan Estudiante de 4,99 €/mes. Stripe Checkout y portal de facturación; los webhooks de Stripe y de Clerk mantienen sincronizados plan y usuario.",
      en: "A free plan (2 documents per month) and a Student plan at €4.99/month. Stripe Checkout and billing portal; Stripe and Clerk webhooks keep plan and user in sync.",
    },
    status: {
      es: "En producción en capystudy.com, con usuarios activos y suscripciones de pago.",
      en: "In production at capystudy.com, with active users and paid subscriptions.",
    },
    different: {
      es: [
        "Cerraría la pequeña carrera del rate limit entre el recuento y la inserción: hoy dos peticiones simultáneas podrían colarse.",
        "Procesaría documentos largos por secciones (map-reduce) en vez de recortarlos.",
        "Añadiría OCR para aceptar PDFs escaneados.",
      ],
      en: [
        "I would close the small race in the rate limiter between counting and inserting: today two simultaneous requests could slip through.",
        "I would process long documents in sections (map-reduce) instead of trimming them.",
        "I would add OCR to accept scanned PDFs.",
      ],
    },
  },

  fitcv: {
    role: {
      es: "Diseño, desarrollo, pagos y despliegue",
      en: "Design, development, payments and deployment",
    },
    problem: {
      es: "Muchos currículums se descartan en el filtro automático (ATS) antes de que una persona los lea, y el candidato nunca sabe por qué.",
      en: "Many résumés are rejected by an applicant tracking system (ATS) before a person reads them, and candidates never learn why.",
    },
    approach: {
      es: "El usuario sube su CV y la oferta, y en unos 30 segundos recibe una puntuación de compatibilidad, las keywords que faltan y acciones priorizadas. No hace falta registrarse, y el CV se borra al terminar.",
      en: "Users upload their résumé and the job posting, and within about 30 seconds get a compatibility score, the missing keywords and prioritised actions. No sign-up needed, and the résumé is deleted afterwards.",
    },
    decisions: [
      {
        title: {
          es: "Prueba sin registro con cuota anónima por IP",
          en: "Sign-up-free trial with an anonymous per-IP quota",
        },
        why: {
          es: "Un visitante tiene 1 análisis gratis al día. Cada uno es una llamada a OpenAI que no se puede atribuir a una cuenta, así que el límite es deliberadamente bajo.",
          en: "A visitor gets 1 free analysis per day. Each one is an OpenAI call that can't be attributed to an account, so the limit is deliberately low.",
        },
      },
      {
        title: {
          es: "IP con hash y sal, nunca en claro",
          en: "Salted IP hash, never the raw address",
        },
        why: {
          es: "El contador funciona con un SHA-256 de la IP más una sal del servidor. El valor guardado no sirve por sí solo, que es justo lo que promete la política de privacidad.",
          en: "The counter works on a SHA-256 of the IP plus a server-side salt. The stored value is useless on its own, which is exactly what the privacy policy promises.",
        },
      },
      {
        title: {
          es: "Traspaso del análisis desde la landing",
          en: "Handing the analysis off from the landing page",
        },
        why: {
          es: "Un `File` no sobrevive a una URL ni a `sessionStorage`. Como el App Router navega en cliente sin destruir el contexto JS, una variable de módulo de un solo uso lleva el archivo al optimizador sin que el usuario repita nada.",
          en: "A `File` can't survive a URL or `sessionStorage`. Since the App Router navigates on the client without tearing down the JS context, a one-shot module variable carries the file to the optimizer so users never re-enter anything.",
        },
      },
      {
        title: {
          es: "Reinicio mensual con Vercel Cron",
          en: "Monthly reset with Vercel Cron",
        },
        why: {
          es: "Un cron el día 1 de cada mes restablece los límites de cada usuario según su plan. El endpoint solo responde si la petición lleva el secreto en `Authorization: Bearer`.",
          en: "A cron on the 1st of each month resets every user's limits according to their plan. The endpoint only answers when the request carries the secret in `Authorization: Bearer`.",
        },
      },
    ],
    business: {
      es: "Plan gratuito (3 análisis al mes), Premium a 9 €/mes y Premium Pro a 19 €/mes, con Stripe y webhooks que actualizan el plan del usuario.",
      en: "A free plan (3 analyses per month), Premium at €9/month and Premium Pro at €19/month, with Stripe and webhooks that update the user's plan.",
    },
    status: {
      es: "En producción en fitcv.tech.",
      en: "In production at fitcv.tech.",
    },
    different: {
      es: [
        "Terminaría la vista que compara el CV original con el optimizado, que sigue pendiente.",
      ],
      en: [
        "I would finish the view that compares the original résumé with the optimised one, which is still pending.",
      ],
    },
  },

  reviewreply: {
    role: {
      es: "Diseño, desarrollo, extensión de Chrome, pagos y despliegue",
      en: "Design, development, Chrome extension, payments and deployment",
    },
    problem: {
      es: "Responder bien a las reseñas de Google es lento y repetitivo para un negocio local, y una mala respuesta a una crítica cuesta clientes.",
      en: "Replying well to Google reviews is slow and repetitive for a local business, and a poor reply to criticism costs customers.",
    },
    approach: {
      es: "El negocio pega la reseña y la app devuelve una respuesta de hasta 400 caracteres en el tono elegido. Gestiona varios negocios y una extensión de Chrome permite generar la respuesta sin salir de la página de reseñas.",
      en: "The business pastes the review and the app returns a reply of up to 400 characters in the chosen tone. It handles several businesses, and a Chrome extension generates the reply without leaving the reviews page.",
    },
    decisions: [
      {
        title: {
          es: "Prompt compuesto por tono, tipo de negocio y valoración",
          en: "Prompt composed from tone, business type and rating",
        },
        why: {
          es: "El prompt de sistema se construye con 4 tonos y 3 tipos de negocio, e incluye reglas según las estrellas: empatía y disculpa por debajo de 3, reconocimiento de lo positivo en 3, invitación a volver desde 4. También fija el límite de 400 caracteres.",
          en: "The system prompt is built from 4 tones and 3 business types, and includes star-based rules: empathy and apology below 3, acknowledging the positives at 3, an invitation to return from 4. It also sets the 400-character limit.",
        },
      },
      {
        title: {
          es: "Un único endpoint para la web y la extensión",
          en: "One endpoint for both the web app and the extension",
        },
        why: {
          es: "La generación acepta la sesión de Clerk o una API key personal en `Authorization: ApiKey …`. La extensión de Chrome usa la clave y no necesita la sesión web.",
          en: "Generation accepts either the Clerk session or a personal API key in `Authorization: ApiKey …`. The Chrome extension uses the key and doesn't need the web session.",
        },
      },
      {
        title: {
          es: "Créditos y límites de negocios en el modelo de usuario",
          en: "Credits and business limits on the user model",
        },
        why: {
          es: "Cada usuario guarda sus créditos (10 al empezar) y cuántos negocios puede gestionar (1 al empezar). El webhook de Stripe los actualiza con el ciclo de la suscripción: alta, renovación, cambio de plan y cancelación.",
          en: "Each user stores their credits (10 to start) and how many businesses they can manage (1 to start). The Stripe webhook updates them across the subscription lifecycle: sign-up, renewal, plan change and cancellation.",
        },
      },
    ],
    business: {
      es: "Plan gratuito (10 créditos), Starter a 9 €/mes, Growth a 29 €/mes y Agency a medida, con Stripe Checkout y portal de facturación.",
      en: "A free plan (10 credits), Starter at €9/month, Growth at €29/month and a custom Agency plan, with Stripe Checkout and billing portal.",
    },
    status: {
      es: "En producción en reviewreply.es, con extensión de Chrome.",
      en: "In production at reviewreply.es, with a Chrome extension.",
    },
    different: {
      es: [
        "Añadiría plantillas reutilizables de respuesta.",
        "Mejoraría la navegación para volver a las pantallas anteriores.",
      ],
      en: [
        "I would add reusable reply templates.",
        "I would improve navigation back to previous screens.",
      ],
    },
  },
};
