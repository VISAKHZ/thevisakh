import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { questions, getQuestionById } from "@/data/questions";
import { Tag } from "@/components/Tag";
import { QuestionCard } from "@/components/QuestionCard";

export function generateStaticParams() {
  return questions.map((q) => ({ id: q.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const question = getQuestionById(params.id);
  if (!question) return {};
  return { title: question.title, description: question.summary };
}

export default function QuestionDetailPage({ params }: { params: { id: string } }) {
  const question = getQuestionById(params.id);
  if (!question) notFound();

  const related = questions.filter((q) => q.id !== question.id).slice(0, 2);

  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max grid lg:grid-cols-[1fr_280px] gap-12">
        <div className="min-w-0">
          <Link
            href="/community/questions"
            className="focus-ring text-xs font-mono text-ink-faint hover:text-signal"
          >
            ← All questions
          </Link>

          <h1 className="mt-8 font-display text-3xl md:text-4xl font-medium text-ink leading-tight">
            {question.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-ink-faint">
            <span>{question.author} · {question.authorRole}</span>
            <span aria-hidden="true">·</span>
            <span>{question.date}</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {question.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <p className="mt-8 text-base text-ink-muted leading-relaxed">{question.body}</p>

          {question.system && (
            <div className="mt-8 border border-border p-5 grid sm:grid-cols-3 gap-4 text-sm">
              {question.system.manufacturer && (
                <div>
                  <p className="text-ink-faint text-xs">Manufacturer</p>
                  <p className="mt-1 text-ink-muted">{question.system.manufacturer}</p>
                </div>
              )}
              {question.system.protocol && (
                <div>
                  <p className="text-ink-faint text-xs">Protocol</p>
                  <p className="mt-1 text-ink-muted">{question.system.protocol}</p>
                </div>
              )}
              {question.system.controller && (
                <div>
                  <p className="text-ink-faint text-xs">Controller</p>
                  <p className="mt-1 text-ink-muted">{question.system.controller}</p>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 border border-dashed border-border p-5 text-xs text-ink-faint">
            Images placeholder — image attachments are supported in a future phase.
          </div>

          <div className="mt-16">
            <p className="eyebrow mb-6">
              {question.answers.length} Answer{question.answers.length !== 1 ? "s" : ""}
            </p>
            <div className="space-y-6">
              {question.answers
                .slice()
                .sort((a, b) => Number(b.accepted) - Number(a.accepted) || b.upvotes - a.upvotes)
                .map((answer) => (
                  <div
                    key={answer.id}
                    className={`border p-6 ${
                      answer.accepted ? "border-signal/60 bg-signal/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-ink">
                        {answer.author} <span className="text-ink-faint">· {answer.role}</span>
                      </p>
                      {answer.accepted && (
                        <span className="font-mono text-[11px] text-signal border border-signal/50 px-2 py-0.5">
                          Accepted
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-ink-muted leading-relaxed">{answer.body}</p>
                    <p className="mt-4 font-mono text-xs text-ink-faint">
                      {answer.upvotes} upvotes · {answer.date}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <aside>
          <p className="eyebrow mb-4">Related Questions</p>
          <div className="grid gap-4">
            {related.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
