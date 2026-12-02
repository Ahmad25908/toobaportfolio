import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Timeline } from "@/components/timeline/Timeline";
import { InterestsGrid } from "@/components/sections/InterestsGrid";
import { FaqSection } from "@/components/sections/FaqSection";
import { interests } from "@/data/interests";
import { profile } from "@/data/profile";
import {
  futureGoals,
  learningPhilosophy,
  technicalInterests,
  timeline,
} from "@/data/timeline";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${profile.name}'s Computer Science journey, learning philosophy, interests and future goals.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  const { education } = profile;
  return (
    <>
      <section aria-labelledby="about-heading" className="hero-glow">
        <Container className="py-16 sm:py-24">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              About
            </p>
            <h1 id="about-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
              A curious student, <span className="text-gradient">still exploring</span>.
            </h1>
            <p className="mt-6 text-lg text-fg-muted">{profile.shortIntro}</p>
          </Reveal>
        </Container>
      </section>

      <Section id="education" eyebrow="Education" title="My CS journey">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <dl className="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-card">
            <div>
              <dt className="text-sm text-fg-muted">Degree</dt>
              <dd className="font-semibold">{education.degree}</dd>
            </div>
            <div>
              <dt className="text-sm text-fg-muted">University</dt>
              <dd className={education.university ? "font-semibold" : "text-fg-muted italic"}>
                {education.university ?? "To be added"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-fg-muted">Expected graduation</dt>
              <dd className={education.graduationYear ? "font-semibold" : "text-fg-muted italic"}>
                {education.graduationYear ?? "To be added"}
              </dd>
            </div>
          </dl>
          <p className="text-lg text-fg-muted">
            I&apos;m studying {education.degree}, building a foundation in
            programming and technology. Right now I&apos;m learning HTML, C++ and
            JavaScript, and I&apos;m excited to turn what I learn into real projects.
          </p>
        </Reveal>
      </Section>

      <Section
        id="philosophy"
        eyebrow="Philosophy"
        title="How I learn"
        className="bg-bg-elevated"
      >
        <Reveal>
          <blockquote className="max-w-3xl border-l-4 border-accent pl-6 text-xl font-medium leading-relaxed sm:text-2xl">
            {learningPhilosophy}
          </blockquote>
        </Reveal>
      </Section>

      <Section id="technical" eyebrow="Technical interests" title="What draws me in">
        <Reveal>
          <ul className="flex flex-wrap gap-3">
            {technicalInterests.map((t) => (
              <li key={t}>
                <Badge>{t}</Badge>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section
        id="timeline"
        eyebrow="Timeline"
        title="Learning timeline"
        intro="Milestones will be dated as they happen."
        className="bg-bg-elevated"
      >
        <Timeline items={timeline} />
      </Section>

      <Section id="interests" eyebrow="Beyond code" title="Personal interests">
        <InterestsGrid items={interests} />
      </Section>

      <Section
        id="football"
        eyebrow="On the pitch"
        title="Football"
        className="bg-bg-elevated"
      >
        <Reveal>
          <p className="max-w-2xl text-lg text-fg-muted">
            I enjoy football. It&apos;s a great way to stay active, enjoy teamwork
            and take a break from screens.
          </p>
        </Reveal>
      </Section>

      <Section id="goals" eyebrow="Looking ahead" title="Future learning goals">
        <Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {futureGoals.map((g) => (
              <li
                key={g}
                className="rounded-2xl border border-border bg-surface p-5 shadow-card"
              >
                {g}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <FaqSection className="bg-bg-elevated" />
    </>
  );
}
