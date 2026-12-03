/**
 * THE CURATED LIST.
 *
 * This hub does not scan your GitHub account. Nothing appears here unless you
 * put it here, and anything with `visible: false` is kept off the site while
 * staying in the file as a reminder.
 *
 * NOTE: the descriptions below were drafted from each repo's commit history and
 * file layout. Read them over and rewrite in your own words — you know what
 * these actually do.
 */

export type Status = "live" | "active" | "paused" | "archived";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  status: Status;
  year: string;
  repo?: string;   // omit for private repos you don't want linked
  demo?: string;
  visible: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "cybersift",
    title: "CyberSift",
    tagline: "Threat-intelligence scanning with cross-scan memory",
    description:
      "A scanning pipeline that remembers what it has already seen. Builds a corpus across scans, scores findings for novelty so repeat noise sinks, and merges entities that refer to the same thing. Split into an API, a backend worker and a frontend.",
    tags: ["Python", "Threat Intel", "Next.js", "Security"],
    status: "active",
    year: "2026",
    repo: "https://github.com/karansoni08/CyberSift",
    visible: true,
    featured: true,
  },
  {
    slug: "hera",
    title: "HERA",
    tagline: "TRACE-framework analysis with a history-backed dashboard",
    description:
      "Implements the TRACE framework over a SQLite history store, with a dashboard for reading results back over time rather than one run at a time.",
    tags: ["Python", "SQLite", "Dashboard", "Security"],
    status: "active",
    year: "2026",
    repo: "https://github.com/karansoni08/HERA",
    visible: true,
    featured: true,
  },
  {
    slug: "threat-modeling-classification",
    title: "Threat Modeling Classification",
    tagline: "Classifying threats into structured model categories",
    description:
      "Machine-learning work on sorting described threats into threat-model categories, so modelling doesn't start from a blank page every time.",
    tags: ["Python", "ML", "Threat Modeling"],
    status: "paused",
    year: "2026",
    repo: "https://github.com/karansoni08/Threat-Modeling-Classification",
    visible: true,
    featured: true,
  },
  {
    slug: "privacy-policy-analyzer",
    title: "Privacy Policy Analyzer",
    tagline: "Reading the policy nobody reads",
    description:
      "Pulls a privacy policy apart and surfaces what it actually permits — what gets collected, who it is shared with, and what you cannot opt out of.",
    tags: ["JavaScript", "NLP", "Privacy"],
    status: "paused",
    year: "2025",
    // Private repo — no link. Add `repo:` if you make it public.
    visible: true,
  },
  {
    slug: "rsa",
    title: "RSA",
    tagline: "RSA built from the number theory up",
    description:
      "A from-scratch implementation of RSA — key generation, encryption and decryption — written to understand the mathematics rather than to be used in production.",
    tags: ["Python", "Cryptography"],
    status: "archived",
    year: "2024",
    repo: "https://github.com/karansoni08/RSA",
    visible: true,
  },

  // ---------------------------------------------------------------------
  // Hidden: scratch, learning and notes repos. Flip `visible` to show one.
  // ---------------------------------------------------------------------
  {
    slug: "langchain-experiments",
    title: "LangChain Experiments",
    tagline: "Prompting, structured output and model plumbing",
    description: "Scratch work on LangChain models, prompts and structured output.",
    tags: ["Python", "LLM", "LangChain"],
    status: "paused",
    year: "2026",
    visible: false,
  },
  {
    slug: "fastapi-playground",
    title: "FastAPI Playground",
    tagline: "Learning FastAPI",
    description: "Scratch API work.",
    tags: ["Python", "FastAPI"],
    status: "archived",
    year: "2026",
    visible: false,
  },
  {
    slug: "git-notes",
    title: "Git Notes",
    tagline: "Personal git reference",
    description: "Notes to self about git.",
    tags: ["Notes"],
    status: "archived",
    year: "2026",
    visible: false,
  },
];

export const visibleProjects = projects.filter((p) => p.visible);
