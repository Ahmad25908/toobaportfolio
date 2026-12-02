import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { learningAreas, skills } from "@/data/skills";
import { plannedIdeas, projects } from "@/data/projects";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Skills & Projects",
  description: `${profile.name}'s current skills (HTML, C++, JavaScript at beginner level), learning areas and project showcase.`,
  alternates: { canonical: "/projects" },
  openGraph: { url: "/projects" },
};

export default function ProjectsPage() {
  const languages = skills.filter((s) => s.category === "Programming language");
  return (
    <>
      <section aria-labelledby="projects-heading" className="hero-glow">
        <Container className="py-16 sm:py-24">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Skills &amp; Projects
            </p>
            <h1 id="projects-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
              Learning in <span className="text-gradient">the open</span>.
            </h1>
            <p className="mt-6 text-lg text-fg-muted">
              A transparent look at what I&apos;m learning and building. Levels are
              described honestly rather than with made-up percentages.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section id="skills" eyebrow="Technical skills" title="Skills">
        <SkillsGrid items={skills} />
      </Section>

      <Section
        id="languages"
        eyebrow="Languages"
        title="Programming languages"
        className="bg-bg-elevated"
      >
        <Reveal>
          <ul className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <li key={l.name}>
                <Badge>
                  {l.name} · {l.level}
                </Badge>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="learning" eyebrow="Right now" title="Current learning areas">
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-3">
            {learningAreas.map((a) => (
              <li
                key={a}
                className="rounded-2xl border border-border bg-surface p-5 shadow-card"
              >
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section
        id="progress"
        eyebrow="Progress"
        title="Learning progress"
        intro="All three technologies are at the Beginner / Learning stage. This will be updated as skills are verified."
        className="bg-bg-elevated"
      >
        <Reveal>
          <ul className="space-y-3">
            {skills.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-4 rounded-xl border border-border bg-surface px-5 py-3">
                <span className="font-medium">{s.name}</span>
                <Badge tone="muted">{s.level}</Badge>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="academic" eyebrow="Academic projects" title="Featured projects">
        <ProjectsGrid items={projects} />
      </Section>

      <Section
        id="future"
        eyebrow="Ideas"
        title="Future project opportunities"
        intro="These are planned ideas, not completed work."
        className="bg-bg-elevated"
      >
        <ul className="grid gap-6 sm:grid-cols-3">
          {plannedIdeas.map((idea, i) => (
            <Reveal as="li" key={idea.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-dashed border-border bg-surface p-6">
                <Badge tone="muted">Planned</Badge>
                <h3 className="mt-3 text-lg font-semibold">{idea.title}</h3>
                <p className="mt-2 text-fg-muted">{idea.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
