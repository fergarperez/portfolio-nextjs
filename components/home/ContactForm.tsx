"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact } from "@/lib/actions";
import {
  initialContactState,
  type ContactField,
  type ContactState,
} from "@/lib/contact";
import type { Dictionary } from "@/lib/dictionaries";

type Labels = Dictionary["form"];

const inputClass =
  "w-full rounded-xl border border-line bg-ink-900 px-4 py-3 text-fg placeholder:text-fg-dim/60 transition-colors focus:border-accent aria-[invalid=true]:border-red-400";

export function ContactForm({ labels }: { labels: Labels }) {
  const [state, formAction, pending] = useActionState<ContactState, FormData>(
    sendContact,
    initialContactState,
  );
  // Marca de tiempo del montaje: el servidor rechaza envíos demasiado rápidos.
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  // React reinicia el formulario tras cada envío; la marca se añade aquí, no en un input.
  const action = (formData: FormData) => {
    formData.set("startedAt", String(mountedAt.current));
    return formAction(formData);
  };

  const errors = state.status === "error" ? (state.errors ?? {}) : {};
  const values = state.status === "error" ? state.values : undefined;

  const renderField = ({
    name,
    label,
    type = "text",
    autoComplete,
  }: {
    name: ContactField;
    label: string;
    type?: string;
    autoComplete?: string;
  }) => {
    const code = errors[name];
    const common = {
      id: name,
      name,
      defaultValue: values?.[name] ?? "",
      "aria-invalid": code ? true : undefined,
      "aria-describedby": code ? `${name}-error` : undefined,
      className: inputClass,
    } as const;

    return (
      <div key={name} className="flex flex-col gap-2">
        <label htmlFor={name} className="font-mono text-label uppercase">
          {label}
        </label>
        {name === "message" ? (
          <textarea {...common} rows={6} required />
        ) : (
          <input {...common} type={type} autoComplete={autoComplete} required />
        )}
        {code && (
          <p id={`${name}-error`} className="text-sm text-red-300">
            {labels.errors[code]}
          </p>
        )}
      </div>
    );
  };

  if (state.status === "success") {
    return (
      <p
        role="status"
        className="rounded-2xl border border-line bg-ink-800 p-8 text-lead"
      >
        {labels.success}
      </p>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-6" noValidate>
      {renderField({ name: "name", label: labels.name, autoComplete: "name" })}
      {renderField({
        name: "email",
        label: labels.email,
        type: "email",
        autoComplete: "email",
      })}
      {renderField({ name: "message", label: labels.message })}

      {/* Honeypot: invisible para personas y lectores de pantalla */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-accent px-7 py-4 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? labels.sending : labels.submit}
        </button>
        <p aria-live="polite" className="text-sm text-red-300">
          {state.status === "error" && state.reason !== "invalid"
            ? labels.failure[state.reason]
            : ""}
        </p>
      </div>
    </form>
  );
}
