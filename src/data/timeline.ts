import type { Milestone } from "@/types";

/**
 * Editable learning timeline. Dates are intentionally empty:
 * add `date: "2025"` etc. only when real.
 */
export const timeline: Milestone[] = [
  {
    title: "Started BS Computer Science",
    description:
      "Began the degree and started building a foundation in computing.",
    date: null,
  },
  {
    title: "Exploring HTML, C++ and JavaScript",
    description:
      "Learning the basics of each language and how they fit together.",
    date: null,
  },
  {
    title: "Building first projects",
    description:
      "Next step: turning what I learn into small projects I can share here.",
    date: null,
  },
];

export const futureGoals: string[] = [
  "Strengthen programming fundamentals",
  "Build and share my first projects",
  "Explore web development further",
  "Apply what I learn through internship opportunities",
];

export const learningPhilosophy =
  "I learn best by trying things, making mistakes and improving a little each day. Consistency matters more to me than speed.";

export const technicalInterests: string[] = [
  "Programming and problem solving",
  "How the web works",
  "Exploring new technologies",
];
