import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-signal text-base hover:bg-signal-soft border border-signal",
  secondary:
    "bg-transparent text-ink border border-border-strong hover:border-signal hover:text-signal",
  ghost:
    "bg-transparent text-ink-muted hover:text-signal border border-transparent",
};

const base =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 font-mono text-[13px] tracking-wide transition-colors duration-150";

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  ...props
}: {
  href?: string;
  variant?: Variant;
  children: React.ReactNode;
  className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = `${base} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
