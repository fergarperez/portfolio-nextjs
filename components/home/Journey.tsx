import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

type Entry = { label: string; title: string; detail?: string };

export function Journey({
  lang,
  journey,
}: {
  lang: Locale;
  journey: Dictionary["journey"];
}) {
  // Formación primero (sin fechas confirmadas) y después cada lanzamiento por año.
  const entries: Entry[] = [
    ...profile.education.map((item) => ({
      label: journey.education,
      title: item.title[lang],
      detail: item.institution ?? undefined,
    })),
    ...[...projects]
      .sort((a, b) => a.year - b.year)
      .map((project) => ({
        label: `${journey.launch} · ${project.year}`,
        title: project.name,
        detail: project.tagline[lang],
      })),
  ];

  return (
    <section className="hairline-t">
      <div className="shell py-24 sm:py-32">
        <Reveal>
          <Kicker index="03">{journey.kicker}</Kicker>
          <h2 className="mt-4 mb-16 max-w-[18ch] text-title font-medium">
            {journey.title}
          </h2>
        </Reveal>

        <ol className="relative ml-2 border-l border-line">
          {entries.map((entry) => (
            <li
              key={`${entry.label}-${entry.title}`}
              className="relative pb-12 pl-8 last:pb-0"
            >
              <Reveal>
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-accent"
                />
                <p className="font-mono text-label text-accent-soft uppercase">
                  {entry.label}
                </p>
                <h3 className="mt-2 text-heading font-medium">{entry.title}</h3>
                {entry.detail && (
                  <p className="mt-1 max-w-[52ch] text-fg-dim">
                    {entry.detail}
                  </p>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
