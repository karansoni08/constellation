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

export const projects: Project[] = [];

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
