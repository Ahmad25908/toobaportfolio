export type SkillLevel = "Beginner / Learning" | "Intermediate" | "Advanced";

export interface Skill {
  name: string;
  level: SkillLevel;
  category: "Programming language" | "Web";
  description: string;
  /** Topics on the learning path (goals, not claims of mastery). */
  topics: string[];
}

export type ProjectStatus = "Planned" | "In progress" | "Completed";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  image: string | null;
  imageAlt?: string;
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface PlannedIdea {
  title: string;
  description: string;
}

export interface Milestone {
  title: string;
  description: string;
  /** Leave null unless a real date is known. */
  date: string | null;
}

export interface Interest {
  title: string;
  description: string;
  icon: "football" | "activities" | "explore" | "learning";
}

export interface Profile {
  name: string;
  headline: string;
  heroTitle: string[];
  heroDescription: string;
  shortIntro: string;
  education: {
    degree: string;
    /** null until Tooba adds it */
    university: string | null;
    graduationYear: string | null;
  };
  contact: {
    email: string | null;
    linkedin: string | null;
    github: string | null;
    /** path under /public, e.g. "/resume/tooba-resume.pdf" */
    resumeUrl: string | null;
  };
  profileImage: string | null;
}
