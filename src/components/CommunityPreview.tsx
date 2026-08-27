import Link from "next/link";
import { questions } from "@/data/questions";
import { trendingTags, engineers, articles } from "@/data/community";
import { Tag } from "./Tag";

export function CommunityPreview() {
  const latest = [...questions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const popular = [...questions].sort((a, b) => b.upvotes - a.upvotes);

  return (
    <div>
      <p className="mb-6 text-xs font-mono text-ink-faint">
        Demo data shown for illustration — not live community statistics.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        <div className="bg-base p-6">
          <p className="eyebrow mb-4">Latest Questions</p>
          <ul className="space-y-3">
            {latest.map((q) => (
              <li key={q.id}>
                <Link
                  href={`/community/questions/${q.id}`}
                  className="focus-ring text-sm text-ink-muted hover:text-signal leading-snug"
                >
                  {q.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-base p-6">
          <p className="eyebrow mb-4">Popular Questions</p>
          <ul className="space-y-3">
            {popular.map((q) => (
              <li key={q.id} className="flex justify-between gap-3">
                <Link
                  href={`/community/questions/${q.id}`}
                  className="focus-ring text-sm text-ink-muted hover:text-signal leading-snug"
                >
                  {q.title}
                </Link>
                <span className="font-mono text-xs text-ink-faint shrink-0">{q.upvotes}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-base p-6">
          <p className="eyebrow mb-4">Trending Tags</p>
          <div className="flex flex-wrap gap-2">
            {trendingTags.slice(0, 8).map((t) => (
              <Tag key={t.name}>{t.name}</Tag>
            ))}
          </div>
        </div>

        <div className="bg-base p-6">
          <p className="eyebrow mb-4">Top Engineers</p>
          <ul className="space-y-3">
            {engineers.slice(0, 4).map((e) => (
              <li key={e.id} className="flex justify-between text-sm">
                <span className="text-ink-muted">{e.name}</span>
                <span className="font-mono text-xs text-ink-faint">{e.reputation}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-px bg-border">
        <div className="bg-base p-6">
          <p className="eyebrow mb-4">Recent Articles</p>
          <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
            {articles.slice(0, 4).map((a) => (
              <li key={a.id}>
                <Link
                  href={`/knowledge/${a.id}`}
                  className="focus-ring text-sm text-ink-muted hover:text-signal leading-snug"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
