import { Kicker } from "@/components/ui/Kicker";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function Stack({
  lang,
  stack,
}: {
  lang: Locale;
  stack: Dictionary["stack"];
}) {
  // Los grupos vacíos (pendiente nº 9) no se pintan.
  const groups = profile.stack.filter((group) => group.items.length > 0);
  const all = groups.flatMap((group) => group.items);

  return (
    <section className="hairline-t">
      <div className="shell py-24 sm:py-32">
        <Reveal>
          <Kicker index="04">{stack.kicker}</Kicker>
          <h2 className="mt-4 mb-12 max-w-[18ch] text-title font-medium">
            {stack.title}
          </h2>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-3">
          {groups.map((group) => (
            <Reveal key={group.id}>
              <h3 className="font-mono text-label text-fg-dim uppercase">
                {group.label[lang]}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-ink-900 px-4 py-2 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      {all.length > 0 && (
        <div className="hairline-t py-8 font-serif text-heading text-fg-dim italic">
          <Marquee
            items={all.map((item) => (
              <span key={item} className="flex items-center gap-12">
                {item}
                <span aria-hidden className="text-accent not-italic">
                  ✦
                </span>
              </span>
            ))}
          />
        </div>
      )}
    </section>
  );
}
