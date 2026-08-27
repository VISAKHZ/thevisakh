import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { articles } from "@/data/community";

export function generateStaticParams() {
  return articles.map((a) => ({ id: a.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const article = articles.find((a) => a.id === params.id);
  if (!article) return {};
  return { title: article.title, description: article.description };
}

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);
  if (!article) notFound();

  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max max-w-2xl">
        <Link href="/knowledge" className="focus-ring text-xs font-mono text-ink-faint hover:text-signal">
          ← Knowledge
        </Link>

        <p className="eyebrow mt-8 mb-3">{article.category}</p>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-ink leading-tight">
          {article.title}
        </h1>
        <p className="mt-4 text-sm text-ink-faint">
          {article.author} · {article.date} · {article.readingTime}
        </p>

        <p className="mt-8 text-lg text-ink-muted leading-relaxed">{article.description}</p>

        <div className="mt-10 border border-border p-6 text-sm text-ink-faint">
          Full article content is an editable placeholder for Phase 1. Replace with the
          complete written piece before publishing.
        </div>
      </div>
    </div>
  );
}
