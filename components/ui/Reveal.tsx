"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Entrada al viewport. El estado por defecto es el final (visible): solo si hay JS
 * y el elemento está fuera de pantalla se oculta, y el observer lo revela.
 * Sin JS o con reduced-motion (el CSS lo neutraliza) el contenido siempre se ve.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  /** Retraso en ms. */
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const { top } = el.getBoundingClientRect();
    if (top < window.innerHeight) return; // ya visible: no se anima

    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
