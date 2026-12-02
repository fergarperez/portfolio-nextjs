"use client";

import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { useRef, ViewTransition } from "react";

type Cover = { src: string; width: number; height: number; alt: string };

export type WorkRowProps = {
  /** Portada: preview al pasar el ratón y tarjeta visible en táctil. */
  cover?: Cover;
  href: string;
  slug: string;
  index: string;
  name: string;
  year: number;
  tagline: string;
  viewCase: string;
  plansLabel: string;
  /** Planes ya formateados, p. ej. `Free` · `4,99 €/mes`. */
  plans: { name: string; price: string }[];
};

/**
 * Fila editorial con la portada siempre visible. Con ratón: el título se desplaza, la
 * imagen hace zoom y una preview con los planes sigue al cursor.
 */
export function WorkRow({
  href,
  cover,
  slug,
  index,
  name,
  year,
  tagline,
  viewCase,
  plansLabel,
  plans,
}: WorkRowProps) {
  const row = useRef<HTMLAnchorElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = row.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", `${clientX - r.left}px`);
      el.style.setProperty("--py", `${clientY - r.top}px`);
    });
  };

  return (
    <li className="hairline-t last:border-b last:border-line">
      <Link
        ref={row}
        href={href as Route}
        onPointerMove={onMove}
        className="group relative grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-6 px-1 py-8 sm:py-12 md:grid-cols-[auto_1fr_minmax(0,22rem)] lg:grid-cols-[auto_1fr_minmax(0,28rem)]"
      >
        <span className="pt-3 font-mono text-label text-accent-soft">
          {index}
        </span>

        <div className="flex flex-col gap-3">
          <ViewTransition name={`project-${slug}`}>
            <h3 className="text-title font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-4 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
              {name}
            </h3>
          </ViewTransition>
          <p className="max-w-[48ch] text-fg-dim">{tagline}</p>
          <p className="mt-2 flex items-center gap-4 font-mono text-label text-fg-dim">
            <span>{year}</span>
            <span
              aria-hidden
              className="text-heading transition-colors group-hover:text-accent"
            >
              ↗
            </span>
            <span className="sr-only">{viewCase}</span>
          </p>
        </div>

        {cover && (
          <div className="col-span-2 overflow-hidden rounded-xl border border-line bg-ink-800 md:col-span-1 md:col-start-3 md:row-start-1">
            <Image
              src={cover.src}
              width={cover.width}
              height={cover.height}
              alt={cover.alt}
              sizes="(min-width: 1024px) 448px, (min-width: 768px) 352px, 100vw"
              quality={90}
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        )}

        {/* Preview anclada al cursor (solo ratón): planes, la imagen ya está en la fila */}
        <div
          aria-hidden
          className="pointer-events-none absolute z-20 hidden w-60 -translate-x-1/2 -translate-y-[110%] rounded-2xl border border-line bg-ink-800 p-5 opacity-0 shadow-2xl shadow-black/60 transition-opacity duration-200 group-hover:opacity-100 [@media(pointer:fine)]:block"
          style={{ left: "var(--px, 50%)", top: "var(--py, 0px)" }}
        >
          <p className="font-mono text-label text-accent-soft uppercase">
            {index} · {name}
          </p>
          <p className="mt-2 text-sm text-fg">{viewCase} ↗</p>
          <p className="mt-4 font-mono text-label text-fg-dim uppercase">
            {plansLabel}
          </p>
          <ul className="mt-2 space-y-1 font-mono text-xs text-fg-dim">
            {plans.map((plan) => (
              <li key={plan.name} className="flex justify-between gap-4">
                <span>{plan.name}</span>
                <span className="text-fg">{plan.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </li>
  );
}
