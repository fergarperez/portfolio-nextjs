import { Kicker } from "@/components/ui/Kicker";
import type { Project } from "@/content/projects";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

/** Planes reales: demuestra que el proyecto llega hasta el cobro, no hasta la demo. */
export function PricingStrip({
  lang,
  plans,
  label,
  work,
}: {
  lang: Locale;
  plans: Project["plans"];
  label: string;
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
    <div>
      <Kicker className="mb-4">{label}</Kicker>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
        {plans.map((plan) => (
          <li key={plan.name.en} className="flex flex-col gap-1 bg-ink-800 p-5">
            <span className="text-sm text-fg-dim">{plan.name[lang]}</span>
            <span className="font-mono text-heading text-fg">
              {price(plan.monthlyPrice)}
            </span>
            {plan.allowance && (
              <span className="font-mono text-label text-fg-dim">
                {plan.allowance[lang]}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
