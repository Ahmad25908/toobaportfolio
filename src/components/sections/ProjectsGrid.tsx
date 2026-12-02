import { ProjectCard } from "@/components/cards/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import type { Project } from "@/types";

export function ProjectsGrid({ items }: { items: Project[] }) {
  if (items.length === 0) {
    return (
      <EmptyState title="Projects coming soon">
        Currently focused on learning and building. Finished projects will appear here.
      </EmptyState>
    );
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => (
        <Reveal as="li" key={p.title} delay={i * 0.08}>
          <ProjectCard project={p} />
        </Reveal>
      ))}
    </ul>
  );
}
