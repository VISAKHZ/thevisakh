import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/Button";
import { SearchBar } from "@/components/SearchBar";
import { CommunityPreview } from "@/components/CommunityPreview";
import { QuestionCard } from "@/components/QuestionCard";
import { questions } from "@/data/questions";

export const metadata: Metadata = {
  title: "Controls Community",
  description:
    "Ask a controls question, share a solution, or learn from engineers working with building controls around the world.",
};

export default function CommunityPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeader
          eyebrow="Controls Community"
          title="Engineers Helping Engineers"
          description="Real projects create real problems. Ask a question, share a solution, or learn from engineers working with building controls around the world."
        />

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/community/ask" variant="primary">Ask a Controls Question</Button>
          <Button href="/community/questions" variant="secondary">Browse Discussions</Button>
        </div>

        <div className="mt-12 max-w-xl">
          <SearchBar />
        </div>

        <div className="mt-16">
          <p className="eyebrow mb-6">Recent Discussions</p>
          <div className="grid gap-4">
            {questions.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </div>

        <div className="mt-20">
          <p className="eyebrow mb-6">Community Snapshot</p>
          <CommunityPreview />
        </div>
      </div>
    </div>
  );
}
