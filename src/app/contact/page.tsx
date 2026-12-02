import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactLink } from "@/components/ui/ContactLink";
import { ResumeCard } from "@/components/ui/ResumeCard";
import { ShareButton } from "@/components/ui/ShareButton";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact & Resume",
  description: `Get in touch with ${profile.name} about internship opportunities, and download her resume.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  const { email, linkedin, github } = profile.contact;
  return (
    <>
      <section aria-labelledby="contact-heading" className="hero-glow">
        <Container className="py-16 sm:py-24">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              Contact
            </p>
            <h1 id="contact-heading" className="text-4xl font-bold tracking-tight sm:text-5xl">
              Let&apos;s <span className="text-gradient">connect</span>.
            </h1>
            <p className="mt-6 text-lg text-fg-muted">
              I&apos;m always happy to talk about technology, learning and
              opportunities.
            </p>
          </Reveal>
        </Container>
      </section>

      <Section id="reach" eyebrow="Get in touch" title="Where to find me">
        <Reveal className="grid gap-4 md:grid-cols-3">
          <ContactLink
            icon={<Mail className="size-5" />}
            label="Email"
            href={email ? `mailto:${email}` : null}
            display={email ?? undefined}
            placeholder="Email address to be added"
            external={false}
          />
          <ContactLink
            icon={<LinkedinIcon className="size-5" />}
            label="LinkedIn"
            href={linkedin}
            placeholder="LinkedIn link to be added"
          />
          <ContactLink
            icon={<GithubIcon className="size-5" />}
            label="GitHub"
            href={github}
            placeholder="GitHub link to be added"
          />
        </Reveal>
      </Section>

      <Section id="resume" eyebrow="Resume" title="My resume" className="bg-bg-elevated">
        <Reveal>
          <ResumeCard />
        </Reveal>
      </Section>

      <Section id="internships" eyebrow="Opportunities" title="Open to internships">
        <Reveal>
          <p className="max-w-2xl text-lg text-fg-muted">
            I&apos;m a Computer Science student eager to learn from real-world
            experience. If you have an internship or learning opportunity, I&apos;d
            love to hear from you.
          </p>
          <div className="mt-6">
            <ShareButton />
          </div>
        </Reveal>
      </Section>
    </>
  );
}
