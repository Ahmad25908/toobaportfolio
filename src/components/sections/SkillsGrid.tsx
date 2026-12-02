import { SkillCard } from "@/components/cards/SkillCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Skill } from "@/types";

export function SkillsGrid({ items }: { items: Skill[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => (
        <Reveal as="li" key={s.name} delay={i * 0.08}>
          <SkillCard skill={s} />
        </Reveal>
      ))}
    </ul>
  );
}
