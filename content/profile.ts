import type { Localized } from "@/lib/i18n";

type Education = {
  title: Localized;
  institution: string | null;
};

type StackGroup = {
  id: "frontend" | "backend" | "tools";
  label: Localized;
  items: string[];
};

type Profile = {
  name: string;
  role: Localized;
  location: Localized;
  timeZone: string;
  email: string;
  bio: Localized;
  education: Education[];
  stack: StackGroup[];
  social: { github: string | null; linkedin: string | null };
  /** Ruta bajo `public/`; `null` mientras no exista el PDF. */
  cv: Localized<string | null>;
};

export const profile: Profile = {
  name: "Fernando Garfella",
  role: { es: "Desarrollador full-stack", en: "Full-stack developer" },
  location: { es: "Valencia, España", en: "Valencia, Spain" },
  timeZone: "Europe/Madrid",
  email: "fgarfella1@gmail.com",
  bio: {
    es: "Desarrollador full-stack en Valencia. He construido y lanzado en solitario tres micro-SaaS con IA que están en producción y tienen planes de pago: de la idea y el diseño al código, la pasarela de pago, el despliegue y la captación.",
    en: "Full-stack developer based in Valencia. I have built and launched three AI micro-SaaS on my own, all in production with paid plans: from idea and design to code, payments, deployment and user acquisition.",
  },
  education: [
    {
      title: {
        es: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)",
        en: "Higher Technician in Web Application Development (DAW)",
      },
      institution: null,
    },
    {
      title: { es: "Ingeniería Informática", en: "Computer Engineering" },
      institution: "Universitat Politècnica de València (UPV)",
    },
  ],
  // PENDIENTE de confirmar: de momento solo lo que se ve en este repositorio.
  stack: [
    {
      id: "frontend",
      label: { es: "Frontend", en: "Frontend" },
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "shadcn/ui",
        "HTML5 Canvas",
      ],
    },
    {
      id: "backend",
      label: { es: "Backend", en: "Backend" },
      items: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "NeonDB",
        "Prisma ORM",
        "WebSockets",
        "Clerk",
        "C#",
        "Java",
        "Python",
        "C / C++",
      ],
    },
    {
      id: "tools",
      label: { es: "Herramientas", en: "Tools" },
      items: ["Git", "Docker", "Linux", "Vercel", "n8n", "AWS"],
    },
  ],
  social: {
    // PENDIENTE de confirmar (deducido del remoto de git).
    github: "https://github.com/fergarperez",
    linkedin: "https://www.linkedin.com/in/fernando-garfella",
  },
  cv: { es: null, en: null },
};
