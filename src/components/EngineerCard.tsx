import { Tag } from "./Tag";
import type { Engineer } from "@/data/community";

export function EngineerCard({ engineer }: { engineer: Engineer }) {
  return (
    <div className="border border-border p-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-surface-raised border border-border flex items-center justify-center font-display text-sm text-signal">
          {engineer.name
            .split(" ")
            .map((p) => p[0])
            .join("")}
        </div>
        <div>
          <p className="font-display text-base text-ink">{engineer.name}</p>
          <p className="text-xs text-ink-faint">
            {engineer.role} · {engineer.location}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-muted leading-relaxed">{engineer.bio}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {engineer.expertise.map((e) => (
          <Tag key={e}>{e}</Tag>
        ))}
      </div>
      <p className="mt-4 font-mono text-xs text-ink-faint">
        {engineer.reputation.toLocaleString()} reputation (demo data)
      </p>
    </div>
  );
}
