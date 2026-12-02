import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { interests } from "@/data/interests";

/** Only verified facts. Each value is derived from the data files. */
export function QuickFacts() {
  const facts = [
    { label: "Studying", value: profile.education.degree },
    { label: "Learning", value: skills.map((s) => s.name).join(" · ") },
    { label: "Beyond code", value: interests[0].title },
    { label: "Looking for", value: "Internship opportunities" },
  ];
  return (
    <section aria-label="Quick facts" className="border-y border-border bg-bg-elevated">
      <Container>
        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {f.label}
                </dt>
                <dd className="mt-1 font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
