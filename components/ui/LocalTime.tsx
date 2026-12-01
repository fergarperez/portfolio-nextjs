"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const id = setInterval(notify, 1000);
  return () => clearInterval(id);
};

/** Hora en vivo de una zona. Hasta hidratar no pinta nada, para evitar desajustes SSR. */
export function LocalTime({
  timeZone,
  locale,
  className = "",
}: {
  timeZone: string;
  locale: string;
  className?: string;
}) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
    () => null,
  );

  return (
    <time suppressHydrationWarning className={`tabular-nums ${className}`}>
      {time ?? "--:--"}
    </time>
  );
}
