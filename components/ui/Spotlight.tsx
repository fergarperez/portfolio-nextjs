"use client";

import { useRef, type ReactNode } from "react";

/** Contenedor con un foco de luz violeta que sigue al cursor (`--mx` / `--my`). */
export function Spotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`relative isolate overflow-hidden ${className}`}
      style={{ "--mx": "70%", "--my": "20%" } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(36rem circle at var(--mx) var(--my), rgb(124 92 255 / 0.16), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
