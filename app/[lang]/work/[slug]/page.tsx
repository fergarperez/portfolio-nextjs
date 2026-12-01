import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { CaseSidebar } from "@/components/case/CaseSidebar";
import { NextProject } from "@/components/case/NextProject";
import { PricingStrip } from "@/components/case/PricingStrip";
import { Kicker } from "@/components/ui/Kicker";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/content/case-studies";
import { getProject, projects } from "@/content/projects";
import { getDictionary, hasLocale, locales } from "@/lib/dictionaries";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projects.map((project) => ({ lang, slug: project.slug })),
  );
}

export async function generateMetadata(
  props: PageProps<"/[lang]/work/[slug]">,
): Promise<Metadata> {
  const { lang, slug } = await props.params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};

  return {
    title: `${project.name} · Fernando Garfella`,
    description: project.description[lang],
  };
}

export default async function CaseStudyPage(
  props: PageProps<"/[lang]/work/[slug]">,
) {
  const { lang, slug } = await props.params;
  const project = getProject(slug);
  const study = caseStudies[slug];
  if (!hasLocale(lang) || !project || !study) notFound();

  const dict = await getDictionary(lang);
  const labels = dict.case;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <main id="main">
      <header className="shell pt-36 pb-16">
        <Link
          href={`/${lang}#work` as Route}
          className="font-mono text-label text-fg-dim uppercase transition-colors hover:text-fg"
        >
          ← {labels.back}
        </Link>
        <Kicker index={project.index} className="mt-10">
          {dict.work.kicker}
        </Kicker>
        <ViewTransition name={`project-${project.slug}`}>
          <h1 className="mt-4 text-display font-medium">{project.name}</h1>
        </ViewTransition>
        <p className="mt-6 max-w-[48ch] text-lead text-fg-dim">
          {project.description[lang]}
        </p>
      </header>

      {project.cover && (
        <div className="shell pb-16">
          <ProjectMedia
            media={project.cover}
            lang={lang}
            priority
            sizes="(min-width: 1440px) 1280px, 100vw"
          />
        </div>
      )}

      <div className="shell grid gap-12 pb-24 lg:grid-cols-[1fr_20rem] lg:gap-20">
        <div className="flex flex-col gap-20">
          <Block title={labels.problem}>{study.problem[lang]}</Block>
          <Block title={labels.approach}>{study.approach[lang]}</Block>

          {project.gallery && project.gallery.length > 0 && (
            <Reveal>
              <Kicker className="mb-4">{labels.gallery}</Kicker>
              <div className="flex flex-col gap-6">
                {project.gallery.map((media) => (
                  <ProjectMedia key={media.src} media={media} lang={lang} />
                ))}
              </div>
            </Reveal>
          )}

          <Reveal>
            <Kicker className="mb-8">{labels.decisions}</Kicker>
            <ol className="flex flex-col gap-10">
              {study.decisions.map((decision, i) => (
                <li key={decision.title.en} className="hairline-t pt-6">
                  <p className="font-mono text-label text-accent-soft">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-heading font-medium">
                    {decision.title[lang]}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-fg-dim">
                    {decision.why[lang]}
                  </p>
                  {decision.discarded && (
                    <p className="mt-3 max-w-[60ch] text-sm text-fg-dim">
                      <span className="font-mono text-label text-fg uppercase">
                        {labels.discarded}:
                      </span>{" "}
                      {decision.discarded[lang]}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <Kicker className="mb-4">{labels.business}</Kicker>
            <p className="mb-8 max-w-[60ch] text-lead text-fg-dim">
              {study.business[lang]}
            </p>
            <PricingStrip
              lang={lang}
              plans={project.plans}
              label={labels.plans}
              work={dict.work}
            />
          </Reveal>

          <Block title={labels.status}>{study.status[lang]}</Block>

          <Reveal>
            <Kicker className="mb-4">{labels.different}</Kicker>
            <ul className="flex max-w-[60ch] list-disc flex-col gap-3 pl-5 text-lead text-fg-dim marker:text-accent">
              {study.different[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <CaseSidebar
          lang={lang}
          project={project}
          study={study}
          labels={labels}
        />
      </div>

      <NextProject lang={lang} project={next} label={labels.next} />
    </main>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <Kicker className="mb-4">{title}</Kicker>
      <p className="max-w-[60ch] text-lead text-fg-dim">{children}</p>
    </Reveal>
  );
}
