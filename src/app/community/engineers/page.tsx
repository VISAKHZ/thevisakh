import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { EngineerCard } from "@/components/EngineerCard";
import { engineers } from "@/data/community";

export const metadata: Metadata = {
  title: "Engineers",
  description: "Sample engineer profiles from the Controls Community.",
};

export default function EngineersPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeader
          eyebrow="Controls Community"
          title="Engineers"
          description="Sample profiles shown for demonstration — not real community members."
        />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineers.map((engineer) => (
            <EngineerCard key={engineer.id} engineer={engineer} />
          ))}
        </div>
      </div>
    </div>
  );
}
