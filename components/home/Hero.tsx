import { Magnetic } from "@/components/ui/Magnetic";
import { LocalTime } from "@/components/ui/LocalTime";
import { Spotlight } from "@/components/ui/Spotlight";
import { SplitText } from "@/components/ui/SplitText";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

type HeroProps = {
  lang: Locale;
  hero: Dictionary["hero"];
  timeZone: string;
  cvHref: string | null;
};

export function Hero({ lang, hero, timeZone, cvHref }: HeroProps) {
  return (
    <Spotlight>
      <section className="shell flex min-h-dvh flex-col justify-center gap-8 pt-32 pb-16">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="inline-flex items-center gap-3 rounded-full border border-line bg-ink-900 py-1.5 pr-4 pl-3 font-mono text-label text-fg uppercase">
            <span
              aria-hidden
              className="size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse-dot"
            />
            {hero.availability}
            <span className="text-fg-dim">
              · <LocalTime timeZone={timeZone} locale={lang} />
            </span>
          </p>
        </div>

        <p className="font-mono text-label text-fg-dim uppercase">
          {hero.kicker}
        </p>

        <h1 className="max-w-[16ch] text-display font-medium">
          <SplitText text={hero.titleBefore.trimEnd()} />{" "}
          <em className="font-serif font-normal text-accent">
            <SplitText
              text={hero.titleHighlight}
              delay={hero.titleBefore.split(" ").length * 60}
            />
          </em>
          <SplitText
            text={hero.titleAfter}
            delay={(hero.titleBefore.split(" ").length + 1) * 60}
          />
        </h1>

        <p className="max-w-[52ch] text-lead text-fg-dim">{hero.subtitle}</p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <Magnetic>
            <a
              href="#work"
              className="inline-flex rounded-full bg-accent px-7 py-4 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-soft"
            >
              {hero.ctaWork} ↓
            </a>
          </Magnetic>
          {cvHref && (
            <Magnetic>
              <a
                href={cvHref}
                download
                className="inline-flex rounded-full border border-line px-7 py-4 text-sm font-medium text-fg transition-colors hover:border-fg-dim"
              >
                {hero.ctaCv}
              </a>
            </Magnetic>
          )}
        </div>
      </section>
    </Spotlight>
  );
}
