"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "./LocaleSwitcher";

type NavLink = { id: string; label: string };

type NavProps = {
  lang: Locale;
  name: string;
  /** Secciones de la home; `id` es el ancla (`#work`). */
  links: NavLink[];
  cta: NavLink;
  localeLabel: string;
  homeLabel: string;
  mainLabel: string;
  menuLabel: string;
  closeLabel: string;
};

/** Barra fija: se compacta al hacer scroll, resalta la sección activa y tiene menú móvil. */
export function Nav({
  lang,
  name,
  links,
  cta,
  localeLabel,
  homeLabel,
  mainLabel,
  menuLabel,
  closeLabel,
}: NavProps) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}`;
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  // El menú guarda la ruta en la que se abrió: al navegar se considera cerrado.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sección activa: la que cruza la franja central del viewport. Solo en la home.
  useEffect(() => {
    if (!onHome) return;
    const sections = [...links, cta]
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          else
            setActive((current) =>
              current === entry.target.id ? null : current,
            );
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [onHome, links, cta]);

  // Escape cierra el menú y devuelve el foco al botón.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (id: string) => `/${lang}#${id}` as Route;
  const current = onHome ? active : null;

  const linkClass = (id: string) =>
    `text-sm transition-colors ${
      current === id ? "text-fg" : "text-fg-dim hover:text-fg"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`shell flex items-center justify-between gap-4 transition-all duration-500 ease-out-expo ${
          compact || open
            ? "mt-3 h-12 max-w-4xl rounded-full border border-line bg-ink-900/80 backdrop-blur-md"
            : "h-20"
        }`}
      >
        <Link
          href={`/${lang}` as Route}
          aria-label={homeLabel}
          className="font-serif text-xl text-fg italic"
        >
          {compact || open ? "fg" : name}
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <nav
            aria-label={mainLabel}
            className="hidden items-center gap-6 md:flex"
          >
            {links.map(({ id, label }) => (
              <Link
                key={id}
                href={href(id)}
                aria-current={current === id ? "location" : undefined}
                className={linkClass(id)}
              >
                {label}
              </Link>
            ))}
          </nav>

          <Link
            href={href(cta.id)}
            className="hidden rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft sm:inline-flex"
          >
            {cta.label}
          </Link>

          <LocaleSwitcher current={lang} label={localeLabel} />

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? closeLabel : menuLabel}
            onClick={() => setOpenAt(open ? null : pathname)}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-line md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={`absolute inset-x-0 h-px bg-fg transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute inset-x-0 h-px bg-fg transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="shell mt-2 md:hidden">
        <nav
          aria-label={mainLabel}
          className="flex flex-col rounded-2xl border border-line bg-ink-900/95 p-2 backdrop-blur-md"
        >
          {links.map(({ id, label }) => (
            <Link
              key={id}
              href={href(id)}
              aria-current={current === id ? "location" : undefined}
              onClick={() => setOpenAt(null)}
              className={`rounded-xl px-4 py-3 text-lg ${
                current === id ? "bg-white/5 text-fg" : "text-fg-dim"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link
            href={href(cta.id)}
            onClick={() => setOpenAt(null)}
            className="mt-2 rounded-xl bg-accent px-4 py-3 text-center text-lg font-medium text-ink-950"
          >
            {cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
