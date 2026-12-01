export function SkipLink({ label }: { label: string }) {
  return (
    <a
      href="#main"
      className="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-medium text-ink-950 focus:translate-y-0"
    >
      {label}
    </a>
  );
}
