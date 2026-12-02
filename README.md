<div align="center">

# Tooba.dev

**A premium personal developer portfolio for a BS Computer Science student.**

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-0055FF?logo=framer&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

</div>

---

## Overview

Tooba.dev presents a Computer Science student's identity, learning journey, skills and projects in a clean, distinctive design. It is honest by design: skills are shown with descriptive levels instead of made-up percentages, and anything not yet verified shows a clearly marked placeholder instead of invented content.

All personal content lives in typed data files, so the site can be updated without touching any component code.

## Features

- **Four pages**: Home, About, Skills & Projects, Contact & Resume.
- **Light, Dark and System themes**: persisted in `localStorage`, with no flash of the wrong theme on load.
- **Portfolio chatbot**: a floating assistant that answers visitor questions from a curated knowledge base. It handles typos, suggests follow-up questions and declines private or unknown questions honestly. No API key or backend is needed.
- **FAQ section** generated from the same knowledge base as the chatbot, so both always agree.
- **Reusable project-card system** with title, description, technologies, image, GitHub URL, live demo URL and status, plus an empty state while no projects exist.
- **Learning timeline** with editable milestones.
- **Polish**: scroll progress bar, back-to-top button, typed headline, share button, restrained Framer Motion animations that respect `prefers-reduced-motion`.
- **SEO**: per-page titles and descriptions, canonical URLs, Open Graph and Twitter metadata, generated social image, sitemap, robots.txt, favicon and JSON-LD limited to verified facts.
- **Accessibility**: semantic HTML, skip link, visible focus states, keyboard-friendly menu and chat (Esc to close), labelled controls, reduced-motion support.
- **Responsive**: mobile-first layout, tested without horizontal overflow at 320, 375 and 768 px.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 with CSS-variable design tokens |
| Animation | Framer Motion |
| Icons | Lucide React |
| Theming | next-themes |
| Fonts | Geist (via `next/font`) |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 18.18 or newer.

```bash
git clone https://github.com/Ahmad25908/toobaportfolio.git
cd toobaportfolio
npm install
npm run dev
```

Open <http://localhost:3000>.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

### Environment variables

| Name | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL used for canonical links, Open Graph, sitemap and robots (no trailing slash) | `http://localhost:3000` |

## Project structure

```
src/
  app/            Routes (/, /about, /projects, /contact), sitemap, robots, icon, OG image
  components/
    layout/       Container, Section, Footer
    navigation/   Header and mobile menu
    theme/        Providers and theme switcher
    hero/         Hero, typed text, profile avatar
    sections/     Home and page sections, FAQ, quick facts
    cards/        Skill, project and interest cards
    timeline/     Learning timeline
    chatbot/      Chat widget (lazy-loaded)
    ui/           Buttons, badges, reveal animation, contact and resume components
  data/           All editable content
  lib/            Utilities, JSON-LD, chatbot engine
  types/          Shared TypeScript types
public/
  images/         Profile photo and project images
  resume/         Resume PDF
```

## Updating content

Everything editable is in `src/data/`:

| File | What to edit |
| --- | --- |
| `profile.ts` | Name, headline, hero text, university, graduation year, email, LinkedIn, GitHub, resume path, profile photo |
| `skills.ts` | Skills, levels and learning topics |
| `projects.ts` | Real projects and planned ideas |
| `timeline.ts` | Timeline milestones, goals and learning philosophy |
| `interests.ts` | Personal interests |
| `chatbot.ts` | Chatbot knowledge base, FAQ, suggested questions |

Fields set to `null` display a "to be added" placeholder rather than a broken link.

**Add a project**: append an object to `projects` in `src/data/projects.ts`. Put images in `public/images/`.

**Add a resume**: place the PDF in `public/resume/` and set `contact.resumeUrl` in `profile.ts` (for example `"/resume/tooba-resume.pdf"`).

**Add a profile photo**: place the image in `public/images/` and set `profileImage` in `profile.ts`.

## Chatbot architecture

The chatbot is provider-based. `src/lib/chatbot/engine.ts` defines a `ChatProvider` interface, and the default `localProvider` does keyword and typo-tolerant matching over `src/data/chatbot.ts`. To connect an AI backend later, implement `ChatProvider` and pass it to `<ChatWidget provider={...} />`. The UI does not need to change.

## Deployment

The project deploys to [Vercel](https://vercel.com) with zero configuration:

1. Import this repository in Vercel (the framework is detected as Next.js).
2. Add `NEXT_PUBLIC_SITE_URL` with the final domain.
3. Deploy.

## Content policy

This portfolio never invents personal claims. University, graduation year, projects, certifications, achievements and contact details appear only after they are added to `src/data/`.

---

<div align="center">

Built with Next.js, TypeScript and Tailwind CSS.

</div>
