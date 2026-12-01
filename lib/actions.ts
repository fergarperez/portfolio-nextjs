"use server";

import { Resend } from "resend";
import {
  MIN_FILL_MS,
  contactSchema,
  type ContactField,
  type ContactState,
  type ErrorCode,
} from "@/lib/contact";

const str = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
};

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Antispam: honeypot relleno o formulario enviado demasiado rápido. Se responde
  // «éxito» para no dar pistas al bot, pero no se envía nada.
  const startedAt = Number(str(formData, "startedAt"));
  const tooFast =
    !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS;
  if (str(formData, "website") !== "" || tooFast) {
    return { status: "success" };
  }

  const values = {
    name: str(formData, "name"),
    email: str(formData, "email"),
    message: str(formData, "message"),
  };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<ContactField, ErrorCode>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message as ErrorCode;
    }
    return { status: "error", reason: "invalid", errors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    return { status: "error", reason: "unavailable", values };
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from:
        process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
      to,
      replyTo: parsed.data.email,
      subject: `Portfolio · ${parsed.data.name}`,
      // Texto plano: nada de lo escrito por el visitante se interpreta como HTML.
      text: `${parsed.data.message}\n\n— ${parsed.data.name} <${parsed.data.email}>`,
    });
    if (error) return { status: "error", reason: "failed", values };
  } catch {
    return { status: "error", reason: "failed", values };
  }

  return { status: "success" };
}
