import type { PlannedIdea, Project } from "@/types";

/**
 * Add real projects here. Each entry renders as a card on /projects
 * (and the first few appear on the home page).
 *
 * Example:
 * {
 *   title: "My First Web Page",
 *   description: "A simple page built with HTML.",
 *   technologies: ["HTML"],
 *   status: "Completed",
 *   image: "/images/first-page.png",
 *   imageAlt: "Screenshot of my first web page",
 *   githubUrl: "https://github.com/...",
 *   liveUrl: null,
 * }
 */
export const projects: Project[] = [];

/** Future directions. These are ideas, NOT completed work. */
export const plannedIdeas: PlannedIdea[] = [
  {
    title: "Personal web page",
    description:
      "A small HTML and JavaScript project to practise structure and interactivity.",
  },
  {
    title: "Command-line program in C++",
    description:
      "A simple console program to practise logic, input and output.",
  },
  {
    title: "Interactive JavaScript mini-app",
    description:
      "A small browser app to practise handling events and updating the page.",
  },
];
