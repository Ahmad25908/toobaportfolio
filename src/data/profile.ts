import type { Profile } from "@/types";

/**
 * EDIT HERE. Only add facts that are true.
 * Anything left as `null` is shown as a clearly-marked placeholder
 * on the site (never as a broken link).
 */
export const profile: Profile = {
  name: "Tooba",
  headline: "Computer Science Student | Aspiring Developer | Lifelong Learner",
  heroTitle: ["Curious Mind.", "Growing Developer.", "Building Tomorrow."],
  heroDescription:
    "I'm a Computer Science student exploring programming and technology, continuously learning new concepts and developing my skills through practical experience.",
  shortIntro:
    "I'm Tooba, a BS Computer Science student. I'm early in my journey, learning HTML, C++ and JavaScript, and enjoying every new concept along the way.",
  education: {
    degree: "BS Computer Science",
    university: null,
    graduationYear: null,
  },
  contact: {
    email: null, // e.g. "name@example.com"
    linkedin: null, // e.g. "https://www.linkedin.com/in/your-handle"
    github: null, // e.g. "https://github.com/your-handle"
    resumeUrl: null, // e.g. "/resume/tooba-resume.pdf" (place file in public/resume)
  },
  profileImage: null, // e.g. "/images/tooba.jpg" (place file in public/images)
};
