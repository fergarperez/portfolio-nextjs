"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { notFoundCopy } from "@/content/not-found";
import { defaultLocale, hasLocale } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useParams<{ lang: string }>();
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const copy = notFoundCopy[locale];

  return (
    <main className="shell flex flex-1 flex-col items-start justify-center gap-6 py-24">
      <p className="font-mono text-label text-accent-soft">404</p>
      <h1 className="text-title font-medium">{copy.title}</h1>
      <p className="text-lead text-fg-dim">{copy.body}</p>
      <Link href={`/${locale}`} className="underline underline-offset-4">
        {copy.back}
      </Link>
    </main>
  );
}
