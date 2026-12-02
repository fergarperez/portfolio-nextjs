"use client";

import { useEffect, useRef } from "react";

/** Punto + anillo. Solo con puntero fino y sin reduced-motion. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ok = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!ok) return;

    const root = document.documentElement;
    root.dataset.cursor = "on";

    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let frame = 0;
    let seen = false;

    const tick = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current)
        dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
        if (dot.current) dot.current.style.opacity = "1";
        if (ring.current) ring.current.style.opacity = "1";
      }
      const interactive = (e.target as Element | null)?.closest(
        "a, button, [role='button'], input, textarea, select, label",
      );
      ring.current?.setAttribute("data-active", interactive ? "true" : "false");
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      delete root.dataset.cursor;
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[80]">
      <div
        ref={ring}
        className="absolute -top-4 -left-4 size-8 rounded-full border border-accent-soft/60 opacity-0 transition-[width,height,margin,background-color] duration-200 data-[active=true]:-top-6 data-[active=true]:-left-6 data-[active=true]:size-12 data-[active=true]:bg-accent/10"
      />
      <div
        ref={dot}
        className="absolute -top-0.5 -left-0.5 size-1 rounded-full bg-accent-soft opacity-0"
      />
    </div>
  );
}
