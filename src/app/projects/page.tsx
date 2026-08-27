import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, projectDisclosurePrinciple } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "A portfolio of building controls, HVAC, and BMS integration project work.",
};

export default function ProjectsPage() {
  return (
    <div className="section-pad py-20 md:py-28">
      <div className="container-max">
        <SectionHeader eyebrow="Projects" title="Selected work." />
        <p className="mt-6 max-w-xl text-sm text-ink-faint border-l-2 border-signal/60 pl-4">
          {projectDisclosurePrinciple}
        </p>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
