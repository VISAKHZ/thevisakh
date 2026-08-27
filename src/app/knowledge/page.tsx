import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ArticleCard } from "@/components/ArticleCard";
import { articles } from "@/data/community";

export const metadata: Metadata = {
  title: "Knowledge",
  description: "Technical articles on BMS, BACnet, HVAC controls, PID tuning, and chiller sequencing.",
};

export default function KnowledgePage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeader
          eyebrow="Knowledge"
          title="Engineering Knowledge"
          description="Practical, field-oriented writing on building controls — no theory without a use for it."
        />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
