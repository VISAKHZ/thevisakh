import Link from "next/link";
import { Tag } from "./Tag";
import type { Question } from "@/data/questions";

export function QuestionCard({ question }: { question: Question }) {
  return (
    <Link
      href={`/community/questions/${question.id}`}
      className="focus-ring group grid grid-cols-[64px_1fr] gap-5 border border-border p-6 hover:border-signal/60 transition-colors duration-150"
    >
      <div className="flex flex-col items-center justify-start gap-1 text-center border-r border-border pr-5">
        <span className="font-display text-xl text-ink">{question.upvotes}</span>
        <span className="text-[11px] text-ink-faint">votes</span>
        <span className="mt-3 font-display text-lg text-signal">{question.answerCount}</span>
        <span className="text-[11px] text-ink-faint">answers</span>
      </div>

      <div>
        <h3 className="font-display text-lg text-ink group-hover:text-signal transition-colors">
          {question.title}
        </h3>
        <p className="mt-2 text-sm text-ink-muted leading-relaxed">{question.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {question.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
          <span className="ml-auto text-xs text-ink-faint">
            {question.author} · {question.date}
          </span>
        </div>
      </div>
    </Link>
  );
}
