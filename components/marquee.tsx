export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-[var(--line)] bg-bg-2 py-5">
      <div className="flex marquee-track gap-12 whitespace-nowrap">
        {doubled.map((label, i) => (
          <div
            key={`${label}-${i}`}
            className="flex items-center gap-12 shrink-0"
          >
            <span className="mono text-[11px] tracking-[0.25em] uppercase text-fg-soft">
              {label}
            </span>
            <span className="text-accent mono text-[11px]" aria-hidden>
              ◇
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
