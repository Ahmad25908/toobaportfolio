import { Reveal } from "@/components/ui/Reveal";
import type { Milestone } from "@/types";

export function Timeline({ items }: { items: Milestone[] }) {
  return (
    <ol className="relative space-y-8 border-l border-border pl-8">
      {items.map((m, i) => (
        <Reveal as="li" key={m.title} delay={i * 0.08} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[2.45rem] top-1.5 size-3 rounded-full bg-accent ring-4 ring-bg"
          />
          {m.date && (
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {m.date}
            </p>
          )}
          <h3 className="text-lg font-semibold">{m.title}</h3>
          <p className="mt-1 text-fg-muted">{m.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
