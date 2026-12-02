"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { Badge } from "@/components/ui/Badge";
import { ProfileAvatar } from "./ProfileAvatar";
import { TypedText } from "./TypedText";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="hero-glow">
      <Container className="grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div variants={item}>
            <Badge>{profile.education.degree} student</Badge>
          </motion.div>
          <motion.p variants={item} className="mt-5 text-lg font-medium text-fg-muted">
            Hi, I&apos;m {profile.name}.
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-2 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {profile.heroTitle.map((line, i) => (
              <span key={line} className={i === 1 ? "text-gradient block" : "block"}>
                {line}
              </span>
            ))}
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-fg-muted">
            {profile.heroDescription}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-4 min-h-7 text-base font-medium text-fg"
          >
            Currently learning:{" "}
            <TypedText phrases={[...skills.map((s) => s.name), "new things every day"]} />
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <LinkButton href="/about">Explore My Journey</LinkButton>
            <LinkButton href="/contact" variant="secondary">
              Contact Me
            </LinkButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProfileAvatar />
        </motion.div>
      </Container>
    </section>
  );
}
