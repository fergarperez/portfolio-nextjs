import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { WorkRow } from "./WorkRow";

export function Work({
  lang,
  work,
}: {
  lang: Locale;
  work: Dictionary["work"];
}) {
  const money = new Intl.NumberFormat(lang, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

  const price = (monthly: number | null) =>
    monthly === null
      ? work.custom
      : monthly === 0
        ? work.free
        : `${money.format(monthly)}${work.perMonth}`;

  return (
    <section id="work" className="shell scroll-mt-24 py-24 sm:py-32">
      <Reveal>
        <Kicker index="01">{work.kicker}</Kicker>
        <h2 className="mt-4 mb-12 max-w-[18ch] text-title font-medium">
          {work.title}
        </h2>
      </Reveal>
      <ul>
        {projects.map((project) => (
          <WorkRow
            key={project.slug}
            href={`/${lang}/work/${project.slug}`}
            slug={project.slug}
            cover={
              project.cover?.type === "image"
                ? {
                    src: project.cover.src,
                    width: project.cover.width,
                    height: project.cover.height,
                    alt: project.cover.alt[lang],
                  }
                : undefined
            }
            index={project.index}
            name={project.name}
            year={project.year}
            tagline={project.tagline[lang]}
            viewCase={work.viewCase}
            plansLabel={work.plans}
            plans={project.plans.map((plan) => ({
              name: plan.name[lang],
              price: price(plan.monthlyPrice),
            }))}
          />
        ))}
      </ul>
    </section>
  );
}
