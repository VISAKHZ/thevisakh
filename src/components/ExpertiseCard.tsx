export function ExpertiseCard({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group border border-border p-6 hover:border-signal/60 transition-colors duration-150">
      <p className="font-mono text-xs text-ink-faint">{index}</p>
      <h3 className="mt-4 font-display text-xl text-ink">{title}</h3>
      <p className="mt-2 text-sm text-ink-muted leading-relaxed">{description}</p>
    </div>
  );
}
