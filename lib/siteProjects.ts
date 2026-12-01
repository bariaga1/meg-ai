/** Showcase cards for the personal shell. Swap `liveUrl` when a demo is hosted. */

export type SiteProject = {
  id: string;
  title: string;
  blurb: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Shown instead of a link when there's nothing public yet. */
  status?: string;
};

export const SITE_PROJECTS: SiteProject[] = [
  {
    id: "can-i-park-here",
    title: "Can I Park Here?",
    blurb:
      "Point your phone at a parking sign and it tells you OK to Park, Do Not Park, or Uncertain for the time you pick.",
    stack: ["React Native", "Expo", "TypeScript", "OCR"],
    githubUrl: "https://github.com/bariaga1/can-i-park-here",
  },
  {
    id: "careeros",
    title: "CareerOS",
    blurb:
      "Pulls listings from three job APIs and scores each against my resume, with rules for the clear-cut checks and GPT-4o-mini for the judgment calls. Weak matches are dropped before any model call.",
    stack: ["Next.js", "TypeScript", "OpenAI", "SQLite"],
    status: "Personal use for now",
  },
  {
    id: "storefront-studio",
    title: "Storefront Studio",
    blurb:
      "Turns small-business inquiries into a structured client folder. An n8n workflow drafts the first reply with OpenAI, and nothing goes out until a person approves it.",
    stack: ["Next.js", "TypeScript", "n8n", "Docker"],
    status: "In testing · out soon!",
  },
];
