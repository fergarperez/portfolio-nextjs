import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/dictionaries";

// Página mínima de la Fase 1; el Hero definitivo llega en la Fase 3.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { hero } = await getDictionary(lang);

  return (
    <main
      id="main"
      className="shell flex flex-1 flex-col justify-center gap-8 py-24"
    >
      <p className="font-mono text-label text-fg-dim uppercase">
        {hero.kicker}
      </p>
      <h1 className="max-w-[14ch] text-display font-medium">
        {hero.titleBefore}
        <em className="font-serif font-normal text-accent">
          {hero.titleHighlight}
        </em>
        {hero.titleAfter}
      </h1>
      <p className="max-w-[52ch] text-lead text-fg-dim">{hero.subtitle}</p>
    </main>
  );
}
