import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { QuestionCard } from "@/components/QuestionCard";
import { CommunityPreview } from "@/components/CommunityPreview";
import { CTASection } from "@/components/CTASection";
import { Button } from "@/components/Button";
import { questions } from "@/data/questions";

const expertiseAreas = [
  { title: "BMS & BAS", description: "Building Management Systems and automation architecture." },
  { title: "HVAC Controls", description: "AHU, FCU, VAV, chillers, pumps, VFDs and control sequences." },
  { title: "Energy Performance", description: "Monitoring, optimization and operational improvement." },
  { title: "Smart Buildings", description: "Connected systems, analytics and intelligent building strategies." },
  { title: "System Integration", description: "BACnet, Modbus and multi-system integration." },
  { title: "Commissioning", description: "Testing, troubleshooting, tuning and performance verification." },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Philosophy */}
      <section className="section-pad py-20 md:py-28 border-b border-border">
        <div className="container-max grid md:grid-cols-[1fr_1.3fr] gap-10 md:gap-16">
          <SectionHeader eyebrow="Philosophy" title="A Building Is More Than Its Systems." />
          <div className="space-y-4 text-ink-muted leading-relaxed text-base md:text-lg max-w-xl">
            <p>
              Modern buildings contain HVAC, BMS, lighting, security, fire systems, energy
              meters, networks and other technologies — each engineered well on its own,
              and each capable of quietly working against the others.
            </p>
            <p>
              The real challenge is making these systems work together. The objective is
              never simply <span className="text-ink">&ldquo;is the system running?&rdquo;</span> — it&rsquo;s{" "}
              <span className="text-ink">&ldquo;is the building performing?&rdquo;</span>
            </p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-pad py-20 md:py-28 border-b border-border">
        <div className="container-max">
          <SectionHeader eyebrow="Expertise" title="Where the work happens." />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {expertiseAreas.map((area, i) => (
              <ExpertiseCard
                key={area.title}
                index={String(i + 1).padStart(2, "0")}
                title={area.title}
                description={area.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Controls Community */}
      <section className="section-pad py-20 md:py-28 border-b border-border">
        <div className="container-max">
          <SectionHeader
            eyebrow="Controls Community"
            title="Engineers Helping Engineers"
            description="Real projects create real problems. Ask a question, share a solution, or learn from engineers working with building controls around the world."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/community/ask" variant="primary">Ask a Controls Question</Button>
            <Button href="/community" variant="secondary">Browse Discussions</Button>
          </div>

          <div className="mt-12 grid gap-4">
            {questions.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </div>
        </div>
      </section>

      {/* Community preview dashboard */}
      <section className="section-pad py-20 md:py-28 border-b border-border">
        <div className="container-max">
          <SectionHeader eyebrow="Community Snapshot" title="What's happening right now." />
          <div className="mt-12">
            <CommunityPreview />
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Get in touch"
        title="Have a project, or a controls problem worth discussing?"
        primaryHref="/contact"
        primaryLabel="Start a Conversation"
        secondaryHref="/community/questions"
        secondaryLabel="Browse Discussions"
      />
    </>
  );
}
