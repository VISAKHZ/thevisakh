import Link from "next/link";
import type { Article } from "@/data/community";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/knowledge/${article.id}`}
      className="focus-ring group block border border-border p-6 hover:border-signal/60 transition-colors duration-150"
    >
      <div className="flex items-center justify-between">
        <p className="eyebrow">{article.category}</p>
        <p className="font-mono text-xs text-ink-faint">{article.readingTime}</p>
      </div>
      <h3 className="mt-3 font-display text-lg text-ink group-hover:text-signal transition-colors">
        {article.title}
      </h3>
      <p className="mt-2 text-sm text-ink-muted leading-relaxed">{article.description}</p>
      <p className="mt-4 text-xs text-ink-faint">
        {article.author} · {article.date}
      </p>
    </Link>
  );
}
