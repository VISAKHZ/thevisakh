import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ExpertiseCard } from "@/components/ExpertiseCard";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Expertise",
  description: "BMS, HVAC controls, energy performance, smart buildings, system integration and commissioning.",
};

const areas = [
  { title: "BMS & BAS", description: "Building Management Systems and automation architecture." },
  { title: "HVAC Controls", description: "AHU, FCU, VAV, chillers, pumps, VFDs and control sequences." },
  { title: "Energy Performance", description: "Monitoring, optimization and operational improvement." },
  { title: "Smart Buildings", description: "Connected systems, analytics and intelligent building strategies." },
  { title: "System Integration", description: "BACnet, Modbus and multi-system integration." },
  { title: "Commissioning", description: "Testing, troubleshooting, tuning and performance verification." },
];

export default function ExpertisePage() {
  return (
    <div>
      <div className="section-pad py-20 md:py-28">
        <div className="container-max">
          <SectionHeader
            eyebrow="Expertise"
            title="Six disciplines, one objective."
            description="Building performance sits at the intersection of these areas — not inside any single one of them."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {areas.map((area, i) => (
              <ExpertiseCard
                key={area.title}
                index={String(i + 1).padStart(2, "0")}
                title={area.title}
                description={area.description}
              />
            ))}
          </div>
        </div>
      </div>

      <CTASection
        title="Working on a system that isn't performing the way it should?"
        primaryHref="/contact"
        primaryLabel="Start a Conversation"
        secondaryHref="/projects"
        secondaryLabel="See the Work"
      />
    </div>
  );
}
