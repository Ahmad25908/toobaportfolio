import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { siteUrl } from "@/data/site";

/** Structured data limited to verified facts. Optional fields only when set. */
export function personJsonLd() {
  const sameAs = [profile.contact.linkedin, profile.contact.github].filter(
    (u): u is string => Boolean(u),
  );
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    description: profile.headline,
    knowsAbout: skills.map((s) => s.name),
    ...(sameAs.length ? { sameAs } : {}),
    ...(profile.education.university
      ? { alumniOf: profile.education.university }
      : {}),
  };
}
