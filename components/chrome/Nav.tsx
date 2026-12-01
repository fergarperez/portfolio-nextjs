"use client";

import type { Route } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { LocaleSwitcher } from "./LocaleSwitcher";

type NavProps = {
  lang: Locale;
  name: string;
  links: { href: string; label: string }[];
  localeLabel: string;
  homeLabel: string;
  mainLabel: string;
};

/** Barra fija que se compacta al hacer scroll. */
export function Nav({
  lang,
  name,
  links,
  localeLabel,
  homeLabel,
  mainLabel,
}: NavProps) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`shell flex items-center justify-between transition-all duration-500 ease-out-expo ${
          compact
            ? "mt-3 h-12 max-w-3xl rounded-full border border-line bg-ink-900/80 backdrop-blur-md"
            : "h-20"
        }`}
      >
        <Link
          href={`/${lang}` as Route}
          aria-label={homeLabel}
          className="font-serif text-xl text-fg italic"
        >
          {compact ? "fg" : name}
        </Link>
        <div className="flex items-center gap-6">
          <nav
            aria-label={mainLabel}
            className="hidden items-center gap-6 sm:flex"
          >
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href as Route}
                className="text-sm text-fg-dim transition-colors hover:text-fg"
              >
                {label}
              </Link>
            ))}
          </nav>
          <LocaleSwitcher current={lang} label={localeLabel} />
        </div>
      </div>
    </header>
  );
}
