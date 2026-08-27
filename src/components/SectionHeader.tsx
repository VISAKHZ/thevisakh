export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="font-display text-3xl md:text-4xl font-medium leading-tight text-ink">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-ink-muted text-base leading-relaxed">{description}</p>
      )}
    </div>
  );
}
