import { Kicker } from "@/components/ui/Kicker";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function About({
  lang,
  about,
}: {
  lang: Locale;
  about: Dictionary["about"];
}) {
  return (
    <section id="about" className="hairline-t scroll-mt-24">
      <div className="shell grid gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:gap-0">
        <Reveal className="lg:pr-16">
          <Kicker index="02">{about.kicker}</Kicker>
          <h2 className="mt-4 text-title font-medium">{about.title}</h2>
          <p className="mt-8 max-w-[52ch] text-lead text-fg-dim">
            {profile.bio[lang]}
          </p>
        </Reveal>

        {/* Retrato: placeholder hasta recibir la foto (pendiente nº 4) */}
        <Reveal delay={150} className="lg:hairline-x lg:pl-16">
          <div className="relative flex aspect-[4/5] max-w-md items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink-800">
            <span
              aria-hidden
              className="font-serif text-[8rem] text-accent/40 italic"
            >
              fg
            </span>
            <span className="absolute bottom-4 left-4 font-mono text-label text-fg-dim uppercase">
              {about.portrait}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
