import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { QuestionCard } from "@/components/QuestionCard";
import { questions } from "@/data/questions";

export const metadata: Metadata = {
  title: "Questions",
  description: "Browse building controls and BMS troubleshooting questions from the Controls Community.",
};

export default function QuestionsPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader eyebrow="Controls Community" title="All Questions" />
          <Button href="/community/ask" variant="primary">Ask a Question</Button>
        </div>

        <div className="mt-12 grid gap-4">
          {questions.map((q) => (
            <QuestionCard key={q.id} question={q} />
          ))}
        </div>
      </div>
    </div>
  );
}
