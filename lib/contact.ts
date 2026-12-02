import { z } from "zod";

/** Tiempo mínimo de relleno: por debajo, se asume que es un bot. */
export const MIN_FILL_MS = 3000;

/** Los mensajes de error son códigos; el cliente los traduce con el diccionario. */
export type ErrorCode = "required" | "email" | "tooShort" | "tooLong";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "required").max(100, "tooLong"),
  email: z
    .string()
    .trim()
    .min(1, "required")
    .max(200, "tooLong")
    .pipe(z.email("email")),
  message: z
    .string()
    .trim()
    .min(1, "required")
    .min(10, "tooShort")
    .max(3000, "tooLong"),
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      /** `invalid`: fallos por campo · `unavailable`: sin configuración · `failed`: fallo del proveedor. */
      reason: "invalid" | "unavailable" | "failed";
      errors?: Partial<Record<ContactField, ErrorCode>>;
      /** Valores enviados, para no perder lo escrito. */
      values?: Record<ContactField, string>;
    };

export const initialContactState: ContactState = { status: "idle" };
