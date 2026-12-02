import { Compass, Goal, Sparkles, BookOpen, type LucideIcon } from "lucide-react";
import type { Interest } from "@/types";

const icons: Record<Interest["icon"], LucideIcon> = {
  football: Goal,
  activities: Sparkles,
  explore: Compass,
  learning: BookOpen,
};

export function InterestCard({ interest }: { interest: Interest }) {
  const Icon = icons[interest.icon];
  return (
    <article className="theme-transition h-full rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent">
      <span
        aria-hidden="true"
        className="mb-4 flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent"
      >
        <Icon className="size-5" />
      </span>
      <h3 className="text-lg font-semibold">{interest.title}</h3>
      <p className="mt-2 text-fg-muted">{interest.description}</p>
    </article>
  );
}
