import { Kicker } from "@/components/ui/Kicker";
import { LocalTime } from "@/components/ui/LocalTime";
import type { Locale } from "@/lib/i18n";

type FooterProps = {
  lang: Locale;
  name: string;
  timeZone: string;
  location: string;
  rights: string;
  localTime: string;
  links: { href: string; label: string }[];
};

export function Footer({
  lang,
  name,
  timeZone,
  location,
  rights,
  localTime,
  links,
}: FooterProps) {
  return (
    <footer className="hairline-t mt-24">
      <div className="shell flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <Kicker>{localTime}</Kicker>
          <p className="font-mono text-sm text-fg">
            {location} · <LocalTime timeZone={timeZone} locale={lang} />
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="text-fg-dim transition-colors hover:text-fg"
              >
                {label} ↗
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-fg-dim">
          © {new Date().getFullYear()} {name}. {rights}
        </p>
      </div>
    </footer>
  );
}
