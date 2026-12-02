import type { ReactNode } from "react";

/** Cinta lenta. Con reduced-motion se queda estática y envuelve en varias líneas. */
export function Marquee({
  items,
  className = "",
}: {
  items: ReactNode[];
  className?: string;
}) {
  const track = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 motion-safe:animate-marquee motion-reduce:flex-wrap"
    >
      {items.map((item, i) => (
        <li key={i} className="whitespace-nowrap">
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={`flex overflow-hidden ${className}`}>
      {track(false)}
      <span className="contents motion-reduce:hidden">{track(true)}</span>
    </div>
  );
}
