export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-border px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink-muted">
      {children}
    </span>
  );
}
