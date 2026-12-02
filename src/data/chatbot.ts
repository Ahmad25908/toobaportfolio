import { profile } from "./profile";
import { learningAreas, skills } from "./skills";
import { projects } from "./projects";
import { interests } from "./interests";
import { futureGoals, learningPhilosophy } from "./timeline";
import { navItems } from "./site";

/**
 * Curated knowledge base. Answers are built from the same data files as the
 * website, so the bot only ever states what is verified there.
 *
 * - `keywords`: single words (or short phrases) matched against the question.
 * - `question`: shown as a FAQ item on the site when `faq` is true.
 * - `followUps`: suggested next questions shown after the answer.
 */
export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: string;
  question?: string;
  faq?: boolean;
  followUps?: string[];
}

const c = profile.contact;
const name = profile.name;
const list = (items: string[]) =>
  items.length <= 1
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
const skillNames = skills.map((s) => s.name);
const skill = (n: string) => skills.find((s) => s.name === n);

const contactParts: string[] = [];
if (c.email) contactParts.push(`email (${c.email})`);
if (c.linkedin) contactParts.push(`LinkedIn (${c.linkedin})`);
if (c.github) contactParts.push(`GitHub (${c.github})`);
const contactPending =
  "Her contact details are still being added. The Contact page will show her email, LinkedIn, GitHub and resume as soon as they're available.";

const pagesList = list(navItems.map((n) => n.label));

export const knowledgeBase: KnowledgeEntry[] = [
  // ---------- conversation ----------
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "salam", "assalam", "aoa", "hola", "greetings", "good morning", "good evening"],
    answer: `Hello! 👋 I can tell you about ${name}'s studies, skills, interests, projects and how to reach her. What would you like to know?`,
    followUps: ["Who is Tooba?", "What is she learning?", "How can I contact her?"],
  },
  {
    id: "thanks",
    keywords: ["thanks", "thank", "thankyou", "shukriya", "appreciate", "great", "awesome", "nice", "cool"],
    answer: "You're welcome! Anything else you'd like to know about her?",
    followUps: ["Does she have any projects?", "Is she open to internships?"],
  },
  {
    id: "bye",
    keywords: ["bye", "goodbye", "later", "cya"],
    answer: `Thanks for visiting ${name}'s portfolio. Have a great day!`,
  },
  {
    id: "bot",
    keywords: ["chatbot", "bot", "assistant", "help", "can you do", "what can you", "who are you", "are you ai", "robot"],
    answer: `I'm a small assistant built into this site. I'm not a full AI. I answer from a curated list of verified facts about ${name}. I can cover her studies, skills, interests, projects, goals and contact details.`,
    followUps: ["Who is Tooba?", "What are her interests?", "What pages does this site have?"],
  },

  // ---------- about her ----------
  {
    id: "who",
    keywords: ["who", "tooba", "introduce", "yourself", "background", "profile", "summary", "describe"],
    question: "Who is Tooba?",
    faq: true,
    answer: `${name} is a ${profile.education.degree} student, an aspiring developer and a lifelong learner. She is early in her journey, curious by nature, and enjoys learning by building.`,
    followUps: ["What is she studying?", "What are her interests?", "What are her goals?"],
  },
  {
    id: "education",
    keywords: ["study", "studying", "studies", "degree", "education", "major", "course", "bs", "student", "semester", "subject", "field"],
    question: "What is she studying?",
    faq: true,
    answer: `She is studying ${profile.education.degree}.${
      profile.education.university || profile.education.graduationYear
        ? ""
        : " Her university and graduation year haven't been added to the site yet, so I can't say more."
    }`,
    followUps: ["Which programming languages is she learning?", "What are her goals?"],
  },
  {
    id: "university",
    keywords: ["university", "college", "campus", "school", "graduate", "graduation", "graduating", "gpa", "cgpa", "marks", "grades", "result"],
    answer: profile.education.university
      ? `She studies at ${profile.education.university}${profile.education.graduationYear ? `, graduating in ${profile.education.graduationYear}` : ""}.`
      : "Her university, graduation year and grades haven't been added to the site, so I can't share them. I'd rather not guess.",
    followUps: ["What is she studying?", "How can I contact her?"],
  },
  {
    id: "interests",
    keywords: ["interest", "interests", "hobby", "hobbies", "fun", "free", "recreation", "recreational", "activities", "enjoy", "enjoys", "personal", "passion", "passions", "outside"],
    question: "What are her interests?",
    faq: true,
    answer: `Outside of study, she enjoys ${list(interests.map((i) => i.title.toLowerCase()))}.`,
    followUps: ["Does she like football?", "How does she learn?"],
  },
  {
    id: "football",
    keywords: ["football", "soccer", "sport", "sports", "play", "player", "team", "match", "pitch"],
    answer:
      "Yes, she enjoys football. She likes the teamwork and energy, and it keeps her active and balanced alongside her studies. She also takes part in other recreational activities.",
    followUps: ["What are her interests?", "How does she learn?"],
  },
  {
    id: "philosophy",
    keywords: ["learn", "learns", "approach", "method", "philosophy", "mindset", "attitude", "personality", "curious", "motivation", "motivated", "style", "growth"],
    answer: `${learningPhilosophy} She describes herself as curious, growth-oriented and motivated to explore technology.`,
    followUps: ["What are her goals?", "What is she learning?"],
  },
  {
    id: "goals",
    keywords: ["goal", "goals", "future", "plan", "plans", "next", "aspire", "aspiring", "career", "dream", "ambition", "vision", "roadmap", "want", "wants"],
    question: "What are her goals?",
    faq: true,
    answer: `Her current goals: ${list(futureGoals.map((g) => g.toLowerCase()))}.`,
    followUps: ["Is she open to internships?", "Does she have any projects?"],
  },

  // ---------- skills ----------
  {
    id: "skills",
    keywords: ["language", "languages", "programming", "skill", "skills", "tech", "technology", "technologies", "learning", "code", "coding", "know", "knows", "stack", "tools", "developer", "development"],
    question: "Which programming languages is she learning?",
    faq: true,
    answer: `She is learning ${list(skillNames)}, all at a beginner / learning level. She is also working on ${list(learningAreas.map((a) => a.toLowerCase()))}.`,
    followUps: ["Tell me about her C++", "How skilled is she?", "Does she have any projects?"],
  },
  {
    id: "html",
    keywords: ["html", "markup", "webpage", "web page", "semantic"],
    answer: `HTML: ${skill("HTML")?.level}. ${skill("HTML")?.description} Topics on her path: ${list(skill("HTML")?.topics ?? []).toLowerCase()}.`,
    followUps: ["Tell me about her JavaScript", "How skilled is she?"],
  },
  {
    id: "cpp",
    keywords: ["c++", "cpp", "c plus plus", "cplusplus"],
    answer: `C++: ${skill("C++")?.level}. ${skill("C++")?.description} Topics on her path: ${list(skill("C++")?.topics ?? []).toLowerCase()}.`,
    followUps: ["Tell me about her HTML", "How skilled is she?"],
  },
  {
    id: "javascript",
    keywords: ["javascript", "js", "java script", "dom", "frontend", "front-end"],
    answer: `JavaScript: ${skill("JavaScript")?.level}. ${skill("JavaScript")?.description} Topics on her path: ${list(skill("JavaScript")?.topics ?? []).toLowerCase()}.`,
    followUps: ["Tell me about her HTML", "How skilled is she?"],
  },
  {
    id: "level",
    keywords: ["level", "skilled", "expert", "expertise", "proficiency", "proficient", "advanced", "beginner", "good", "experienced", "strong", "strength", "strengths", "weakness", "rating", "percent"],
    answer:
      "She is honest about her level: HTML, C++ and JavaScript are all at a beginner / learning stage. The site deliberately avoids made-up percentages and will update the levels as her skills grow.",
    followUps: ["Does she have any projects?", "What are her goals?"],
  },

  // ---------- work & opportunities ----------
  {
    id: "projects",
    keywords: ["project", "projects", "portfolio", "demo", "showcase", "she built", "she build", "she made", "she created", "has she built", "work samples"],
    question: "Does she have any projects?",
    faq: true,
    answer:
      projects.length === 0
        ? "She doesn't have completed projects listed yet. She's focused on learning and building, and projects will appear on the Skills & Projects page as they're added. The page also lists planned project ideas, clearly marked as plans."
        : `Projects so far: ${list(projects.map((p) => p.title))}. See the Skills & Projects page for details.`,
    followUps: ["What is she learning?", "Is she open to internships?"],
  },
  {
    id: "experience",
    keywords: ["experience", "job", "jobs", "work", "worked", "employment", "employer", "certification", "certifications", "certificate", "certificates", "achievement", "achievements", "award", "awards", "course", "courses", "intern", "freelance"],
    answer:
      "No work experience, certifications or awards are listed on the site yet, and I won't invent any. She is a student at the start of her journey, which is why she is looking for learning opportunities such as internships.",
    followUps: ["Is she open to internships?", "Does she have any projects?"],
  },
  {
    id: "internship",
    keywords: ["internship", "internships", "hire", "hiring", "hired", "opportunity", "opportunities", "available", "availability", "recruit", "recruiter", "vacancy", "position", "collaborate", "collaboration", "open"],
    question: "Is she open to internships?",
    faq: true,
    answer:
      "Yes. She is eager to learn from real-world experience and welcomes internship and learning opportunities. The Contact page is the best place to get in touch.",
    followUps: ["How can I contact her?", "Does she have a resume?"],
  },

  // ---------- contact ----------
  {
    id: "contact",
    keywords: ["contact", "reach", "message", "connect", "touch", "talk", "speak", "social", "socials", "follow", "dm"],
    question: "How can I contact her?",
    faq: true,
    answer:
      contactParts.length > 0
        ? `You can reach her via ${list(contactParts)}. The Contact page has everything in one place.`
        : contactPending,
    followUps: ["Does she have a resume?", "Is she open to internships?"],
  },
  {
    id: "email",
    keywords: ["email", "e-mail", "mail", "gmail", "address"],
    answer: c.email
      ? `Her email is ${c.email}.`
      : "Her email address hasn't been added to the site yet. It will appear on the Contact page once it is.",
    followUps: ["How can I contact her?"],
  },
  {
    id: "linkedin",
    keywords: ["linkedin", "linked"],
    answer: c.linkedin
      ? `Her LinkedIn: ${c.linkedin}`
      : "Her LinkedIn link hasn't been added yet. It will appear on the Contact page once it is.",
    followUps: ["How can I contact her?"],
  },
  {
    id: "github",
    keywords: ["github", "git", "repository", "repo", "repos", "source"],
    answer: c.github
      ? `Her GitHub: ${c.github}`
      : "Her GitHub link hasn't been added yet. It will appear on the Contact page once it is.",
    followUps: ["Does she have any projects?"],
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "curriculum", "vitae", "download", "pdf"],
    answer: c.resumeUrl
      ? "Yes, you can download her resume as a PDF from the Contact page."
      : "Her resume isn't uploaded yet. When it is, you'll be able to download it from the Contact page.",
    followUps: ["How can I contact her?", "Is she open to internships?"],
  },

  // ---------- privacy ----------
  {
    id: "private",
    keywords: ["age", "old", "birthday", "birth", "born", "phone", "number", "whatsapp", "home", "live", "lives", "city", "country", "location", "where", "family", "married", "relationship", "salary", "religion", "cnic", "password", "photo", "picture"],
    answer:
      "I don't share private personal details such as age, address, phone number or family information. To get in touch professionally, please use the Contact page.",
    followUps: ["How can I contact her?", "Who is Tooba?"],
  },

  // ---------- the site ----------
  {
    id: "site",
    keywords: ["built with", "tech stack", "this site", "this website", "website built", "site built", "was built", "was made", "how was this", "website made", "website", "next.js", "nextjs", "react", "tailwind", "typescript", "framer", "made with", "created", "developed", "design", "designed", "vercel", "source code"],
    answer:
      "This portfolio is built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. It supports light, dark and system themes, and works on desktop, tablet and mobile.",
    followUps: ["What pages does this site have?", "How do I switch to dark mode?"],
  },
  {
    id: "pages",
    keywords: ["pages", "page", "site", "navigate", "navigation", "menu", "sections", "section", "find", "where", "sitemap", "explore"],
    answer: `The site has these pages: ${pagesList}. Use the navigation bar at the top, or the menu button on mobile.`,
    followUps: ["Who is Tooba?", "How can I contact her?"],
  },
  {
    id: "theme",
    keywords: ["theme", "dark", "light", "mode", "night", "dark mode", "colour", "color", "appearance"],
    answer:
      "Use the three small icons in the top navigation: sun for light, moon for dark, and monitor to follow your device's setting. Your choice is remembered.",
    followUps: ["What pages does this site have?"],
  },
];

export const suggestedQuestions = [
  "Who is Tooba?",
  "What is she studying?",
  "Which programming languages is she learning?",
  "What are her interests?",
  "Does she have any projects?",
  "How can I contact her?",
];

export const greeting = `Hi! I'm a small assistant that answers questions about ${name}'s portfolio. Try one of the suggestions below, or type your own question.`;

export const fallbackAnswer =
  "I don't have verified information about that, so I'd rather not guess. I can tell you about her studies, the languages she's learning, her interests, goals, projects, internships and how to contact her.";

export const fallbackFollowUps = suggestedQuestions.slice(0, 4);

export const faqEntries = knowledgeBase.filter((e) => e.faq && e.question);
