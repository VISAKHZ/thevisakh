import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description: "Visakh — background across BMS, ELV, HVAC controls, energy performance and smart buildings.",
};

const timeline = [
  "Engineering",
  "BMS & Controls",
  "Project Management",
  "System Integration",
  "Energy Performance",
  "Smart Buildings",
];

export default function AboutPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max grid md:grid-cols-[1fr_1.4fr] gap-12 md:gap-16">
        <SectionHeader eyebrow="About" title="Visakh" />

        <div className="space-y-6 text-ink-muted leading-relaxed max-w-2xl">
          <p>
            [Editable placeholder] Visakh is a building controls professional with
            practical, field-tested experience across BMS, ELV systems, HVAC controls,
            project management, smart buildings, energy performance and business
            development.
          </p>
          <p>
            [Editable placeholder] The work centers on a simple premise: a building
            full of correctly-installed systems is not the same thing as a building
            that performs. Closing that gap — through commissioning discipline,
            sequence tuning, integration, and clear commercial documentation — is
            where most of the value gets created.
          </p>
          <p className="text-sm text-ink-faint">
            Specific employers, certifications, and achievements are intentionally left
            as editable placeholders here rather than invented. Replace this section
            with verified detail before publishing.
          </p>
        </div>
      </div>

      <div className="container-max mt-20">
        <p className="eyebrow mb-8">Experience</p>
        <ol className="grid md:grid-cols-6 gap-px bg-border">
          {timeline.map((stage, i) => (
            <li key={stage} className="bg-base p-5">
              <p className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-display text-sm text-ink leading-snug">{stage}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
