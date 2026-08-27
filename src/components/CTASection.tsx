import { Button } from "./Button";

export function CTASection({
  eyebrow,
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="border-y border-border bg-surface">
      <div className="container-max section-pad py-16 md:py-20 text-center">
        {eyebrow && <p className="eyebrow mb-4 justify-center flex">{eyebrow}</p>}
        <h2 className="font-display text-3xl md:text-4xl font-medium text-ink max-w-2xl mx-auto">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-ink-muted max-w-xl mx-auto leading-relaxed">{description}</p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={primaryHref} variant="primary">
            {primaryLabel}
          </Button>
          {secondaryHref && secondaryLabel && (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
