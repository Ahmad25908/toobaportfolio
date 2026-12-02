import { Hero } from "@/components/hero/Hero";
import { Section } from "@/components/layout/Section";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { InterestsGrid } from "@/components/sections/InterestsGrid";
import { TextLink } from "@/components/sections/TextLink";
import { QuickFacts } from "@/components/sections/QuickFacts";
import { FaqSection } from "@/components/sections/FaqSection";
import { Timeline } from "@/components/timeline/Timeline";
import { interests } from "@/data/interests";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { timeline } from "@/data/timeline";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickFacts />

      <Section
        id="intro"
        eyebrow="Introduction"
        title={`Hello, I'm ${profile.name}`}
        intro={profile.shortIntro}
      >
        <p className="max-w-2xl text-fg-muted">{profile.headline}</p>
      </Section>

      <Section
        id="skills"
        eyebrow="Skills"
        title="What I'm learning"
        intro="Honest levels: I'm at the start of my journey with each of these."
      >
        <SkillsGrid items={skills} />
        <TextLink href="/projects">See skills &amp; projects</TextLink>
      </Section>

      <Section
        id="journey"
        eyebrow="Journey"
        title="My learning journey"
        className="bg-bg-elevated"
      >
        <Timeline items={timeline} />
        <TextLink href="/about">Read my story</TextLink>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Selected projects">
        <ProjectsGrid items={projects.slice(0, 3)} />
        <TextLink href="/projects">All projects</TextLink>
      </Section>

      <Section
        id="interests"
        eyebrow="Beyond code"
        title="Personal interests"
        className="bg-bg-elevated"
      >
        <InterestsGrid items={interests} />
      </Section>

      <FaqSection />
    </>
  );
}
