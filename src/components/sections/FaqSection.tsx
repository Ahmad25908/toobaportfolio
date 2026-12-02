import { ChevronDown } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { faqEntries } from "@/data/chatbot";

/** FAQ is generated from the chatbot knowledge base, so both always agree. */
export function FaqSection({ className }: { className?: string }) {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Frequently asked questions"
      intro="Quick answers about Tooba. For anything else, ask the chat assistant."
      className={className}
    >
      <Reveal className="max-w-3xl space-y-3">
        {faqEntries.map((e) => (
          <details
            key={e.id}
            className="theme-transition group rounded-2xl border border-border bg-surface px-5 shadow-card open:border-accent"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {e.question}
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-fg-muted transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="pb-5 text-fg-muted">{e.answer}</p>
          </details>
        ))}
      </Reveal>
    </Section>
  );
}
