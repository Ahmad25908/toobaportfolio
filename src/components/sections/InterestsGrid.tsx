import { InterestCard } from "@/components/cards/InterestCard";
import { Reveal } from "@/components/ui/Reveal";
import type { Interest } from "@/types";

export function InterestsGrid({ items }: { items: Interest[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={i * 0.08}>
          <InterestCard interest={it} />
        </Reveal>
      ))}
    </ul>
  );
}
