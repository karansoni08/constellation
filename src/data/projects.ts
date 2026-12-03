/**
 * THE CURATED LIST — currently empty, on purpose.
 *
 * This hub does not scan GitHub. Nothing appears on the site unless it is in
 * this array, so a repo existing on your account never puts it on your
 * portfolio. Add an entry when a project is worth showing; set
 * `visible: false` to shelve one without losing the entry.
 *
 * Copy the template at the bottom of this file to add your first project.
 */

export type Status = "live" | "active" | "paused" | "archived";

export type Project = {
  /** URL-safe id. Also the folder name under ~/Projects, by convention. */
  slug: string;
  title: string;
  /** One line that makes someone curious. Shown under the title. */
  tagline: string;
  /** Two or three sentences: what it does, and why it exists. */
  description: string;
  tags: string[];
  status: Status;
  /** Display string, e.g. "2026" or "2026 —". */
  year: string;
  /** Omit for a private repo — the card shows "private" instead of a link. */
  repo?: string;
  demo?: string;
  visible: boolean;
};

export const projects: Project[] = [
  {
    slug: "ariadne",
    title: "Ariadne",
    tagline: "Attack-path threat modelling from pentest reports",
    description:
      "Most tools grade each finding on its own. Ariadne reads a penetration test report as one connected attack scenario \u2014 inferring where one weakness hands an attacker the access needed for the next, then computing the real paths to the crown jewels. It prioritises by how many paths a finding sits on, and reports the smallest set of fixes that breaks the most paths. Every extracted field cites the exact span of source text it came from.",
    tags: ["Python", "LLM", "Attack Graphs", "MITRE ATT&CK", "Security"],
    status: "active",
    year: "2026 \u2014",
    // Repo is private, so no code link; the card shows "private" instead of a
    // link that would 404 for everyone but Karan.
    demo: "/ariadne",
    visible: true,
  },
];

export const visibleProjects = projects.filter((p) => p.visible);

/* ---------------------------------------------------------------------------
Template — copy into the array above:

  {
    slug: "my-thing",
    title: "My Thing",
    tagline: "One line that makes someone curious",
    description:
      "What it does, and why it exists. Two or three sentences is plenty.",
    tags: ["Python", "Security"],
    status: "active",
    year: "2026",
    repo: "https://github.com/karansoni08/my-thing",
    demo: "https://my-thing.vercel.app",
    visible: true,
  },

--------------------------------------------------------------------------- */
