import { Kicker } from "@/components/ui/Kicker";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";
import { labs } from "@/content/labs";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function MoreProjects({
  lang,
  more,
}: {
  lang: Locale;
  more: Dictionary["more"];
}) {
  return (
    <section id="more" className="hairline-t scroll-mt-24">
      <div className="shell py-24 sm:py-32">
        <Reveal>
          <Kicker index="02">{more.kicker}</Kicker>
          <h2 className="mt-4 mb-4 max-w-[18ch] text-title font-medium">
            {more.title}
          </h2>
          <p className="mb-12 max-w-[52ch] text-lead text-fg-dim">
            {more.lead}
          </p>
        </Reveal>

        <ul className="grid gap-4 md:grid-cols-3">
          {labs.map((lab, i) => (
            <li key={lab.slug}>
              <Reveal delay={i * 100} className="h-full">
                <article className="flex h-full flex-col gap-5 rounded-2xl border border-line bg-ink-800 p-6">
                  {lab.cover && (
                    <ProjectMedia
                      media={lab.cover}
                      lang={lang}
                      ratio="16 / 10"
                      sizes="(min-width: 768px) 33vw, 100vw"
                    />
                  )}
                  <h3 className="text-heading font-medium">{lab.name}</h3>
                  <p className="text-fg-dim">{lab.description[lang]}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {lab.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line px-3 py-1 font-mono text-label text-fg-dim"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  {(lab.demoUrl || lab.repoUrl) && (
                    <div className="hairline-t flex gap-6 pt-4 font-mono text-label uppercase">
                      {lab.demoUrl && (
                        <a
                          href={lab.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent-soft transition-colors hover:text-fg"
                        >
                          {more.demo} ↗
                        </a>
                      )}
                      {lab.repoUrl && (
                        <a
                          href={lab.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-accent-soft"
                        >
                          {more.code} ↗
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
