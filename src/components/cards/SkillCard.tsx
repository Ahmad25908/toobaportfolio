import { Badge } from "@/components/ui/Badge";
import type { Skill } from "@/types";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="theme-transition group h-full rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold">{skill.name}</h3>
        <Badge>{skill.level}</Badge>
      </div>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-fg-muted">
        {skill.category}
      </p>
      <p className="mt-4 text-fg-muted">{skill.description}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-fg-muted">
        On my learning path
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {skill.topics.map((t) => (
          <li key={t}>
            <Badge tone="muted">{t}</Badge>
          </li>
        ))}
      </ul>
    </article>
  );
}
