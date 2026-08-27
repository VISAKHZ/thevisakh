import { Tag } from "./Tag";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="border border-border p-6 flex flex-col gap-4">
      <div>
        <p className="eyebrow">{project.systemType}</p>
        <h3 className="mt-2 font-display text-xl text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-ink-faint">{project.location}</p>
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm border-y border-border py-4">
        <div>
          <dt className="text-ink-faint text-xs">Role</dt>
          <dd className="text-ink-muted mt-0.5">{project.role}</dd>
        </div>
        <div>
          <dt className="text-ink-faint text-xs">Scope</dt>
          <dd className="text-ink-muted mt-0.5">{project.scope}</dd>
        </div>
      </dl>

      <p className="text-sm text-ink-muted leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto pt-2">
        {project.technologies.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}
