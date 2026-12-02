import type { Skill } from "@/types";

/** Levels are descriptive labels, not percentages. Update only when verified. */
export const skills: Skill[] = [
  {
    name: "HTML",
    level: "Beginner / Learning",
    category: "Web",
    description:
      "Learning how to structure web pages with semantic markup.",
  },
  {
    name: "C++",
    level: "Beginner / Learning",
    category: "Programming language",
    description:
      "Building foundations in programming logic and core language concepts.",
  },
  {
    name: "JavaScript",
    level: "Beginner / Learning",
    category: "Programming language",
    description:
      "Exploring how to make web pages interactive.",
  },
];

export const learningAreas: string[] = [
  "Programming fundamentals",
  "Problem solving",
  "Web basics",
];
