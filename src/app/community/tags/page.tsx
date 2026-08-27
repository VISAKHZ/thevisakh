import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { trendingTags } from "@/data/community";

export const metadata: Metadata = {
  title: "Tags",
  description: "Browse Controls Community discussions by tag.",
};

export default function TagsPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeader eyebrow="Controls Community" title="Tags" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {trendingTags.map((tag) => (
            <div key={tag.name} className="bg-base p-6 flex items-center justify-between">
              <span className="font-mono text-sm text-ink">{tag.name}</span>
              <span className="font-mono text-xs text-ink-faint">{tag.count} questions</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
