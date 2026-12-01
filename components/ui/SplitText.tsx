import type { CSSProperties } from "react";

/** Revela un texto palabra a palabra con _stagger_. Sin JS: se renderiza completo. */
export function SplitText({
  text,
  stagger = 60,
  delay = 0,
  className = "",
}: {
  text: string;
  /** ms entre palabras. */
  stagger?: number;
  /** ms antes de la primera palabra. */
  delay?: number;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block motion-safe:animate-fade-up"
          style={
            { animationDelay: `${delay + i * stagger}ms` } as CSSProperties
          }
        >
          {word}
          {i < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}
