"use client";

import { useRef, useState } from "react";

/** Botón que copia el email al portapapeles y avisa con un estado _copiado_. */
export function CopyEmail({
  email,
  copyLabel,
  copiedLabel,
  className = "",
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // sin permiso: el enlace mailto sigue disponible al lado
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`cursor-pointer font-mono text-label uppercase transition-colors hover:text-accent-soft ${className}`}
    >
      <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
    </button>
  );
}
