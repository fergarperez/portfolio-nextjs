"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";

/** Cambia de idioma reescribiendo el primer segmento y conservando el resto de la ruta. */
export function LocaleSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const [, , ...rest] = pathname.split("/");
  const tail = rest.length ? `/${rest.join("/")}` : "";

  return (
    <nav
      aria-label={label}
      className="flex items-center gap-1 font-mono text-label uppercase"
    >
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}${tail}` as Route}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            locale === current
              ? "bg-white/10 text-fg"
              : "text-fg-dim hover:text-fg"
          }`}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
