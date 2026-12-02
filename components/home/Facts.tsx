import { Marquee } from "@/components/ui/Marquee";

/** Tira de datos: solo hechos verificables. */
export function Facts({ items }: { items: string[] }) {
  return (
    <div className="hairline-t hairline-b py-5">
      <Marquee
        className="font-mono text-label text-fg-dim uppercase"
        items={items.map((item) => (
          <span key={item} className="flex items-center gap-12">
            {item}
            <span aria-hidden className="text-accent">
              ✦
            </span>
          </span>
        ))}
      />
    </div>
  );
}
