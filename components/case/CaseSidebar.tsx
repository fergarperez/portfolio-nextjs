import type { CaseStudy } from "@/content/case-studies";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

/** Ficha fija con rol, año, stack y enlaces. */
export function CaseSidebar({
  lang,
  project,
  study,
  labels,
}: {
  lang: Locale;
  project: Project;
  study: CaseStudy;
  labels: Dictionary["case"];
}) {
  const row = "hairline-t flex flex-col gap-1 py-4 first:border-t-0";
  const term = "font-mono text-label text-fg-dim uppercase";

  return (
    <aside className="lg:sticky lg:top-28 lg:self-start">
      <dl>
        <div className={row}>
          <dt className={term}>{labels.role}</dt>
          <dd>{study.role[lang]}</dd>
        </div>
        <div className={row}>
          <dt className={term}>{labels.year}</dt>
          <dd className="font-mono">{project.year}</dd>
        </div>
        {project.stack.length > 0 && (
          <div className={row}>
            <dt className={term}>{labels.stack}</dt>
            <dd>
              <ul className="mt-1 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        <div className={row}>
          <dt className={term}>{labels.links}</dt>
          <dd className="flex flex-col gap-2 font-mono text-label uppercase">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-soft transition-colors hover:text-fg"
            >
              {labels.live} ↗
            </a>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent-soft"
              >
                GitHub ↗
              </a>
            )}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
