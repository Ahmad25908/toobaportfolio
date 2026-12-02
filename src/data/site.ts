import { profile } from "./profile";

/** Set NEXT_PUBLIC_SITE_URL in Vercel once the real domain is known. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const siteConfig = {
  name: `${profile.name}`,
  title: `${profile.name} | Computer Science Student`,
  description: `${profile.name} is a BS Computer Science student learning HTML, C++ and JavaScript. Explore the learning journey, skills and how to get in touch.`,
  url: siteUrl,
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Skills & Projects" },
  { href: "/contact", label: "Contact" },
] as const;
