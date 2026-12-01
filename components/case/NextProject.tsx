import type { Route } from "next";
import Link from "next/link";
import { Kicker } from "@/components/ui/Kicker";
import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";

export function NextProject({
  lang,
  project,
  label,
}: {
  lang: Locale;
  project: Project;
  label: string;
}) {
  return (
    <Link
      href={`/${lang}/work/${project.slug}` as Route}
      className="group hairline-t block"
    >
      <div className="shell py-16 sm:py-24">
        <Kicker>{label}</Kicker>
        <p className="mt-4 text-display font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-4 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
          {project.name} <span className="text-accent">→</span>
        </p>
        <p className="mt-4 max-w-[48ch] text-fg-dim">{project.tagline[lang]}</p>
      </div>
    </Link>
  );
}
