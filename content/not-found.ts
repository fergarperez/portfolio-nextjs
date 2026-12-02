import type { Localized } from "@/lib/i18n";

// Fuera de los diccionarios porque `not-found.tsx` no recibe `params` y lo
// resuelve en cliente: así el bundle no arrastra los diccionarios enteros.
export const notFoundCopy: Localized<{
  title: string;
  body: string;
  back: string;
}> = {
  es: {
    title: "Página no encontrada",
    body: "La dirección no existe o ha cambiado.",
    back: "Volver al inicio",
  },
  en: {
    title: "Page not found",
    body: "This address doesn't exist or has moved.",
    back: "Back to home",
  },
};
