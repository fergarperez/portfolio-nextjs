import type { ReactNode } from "react";

/** Etiqueta mono de sección: `01 / TRABAJO`. */
export function Kicker({
  index,
  children,
  className = "",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`font-mono text-label text-fg-dim uppercase ${className}`}>
      {index && <span className="text-accent-soft">{index} / </span>}
      {children}
    </p>
  );
}
