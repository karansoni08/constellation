import type { Project, Status } from "@/data/projects";

const statusStyle: Record<Status, { label: string; dot: string; text: string }> = {
  live: { label: "Live", dot: "bg-emerald-400", text: "text-emerald-300" },
  active: { label: "Active", dot: "bg-accent", text: "text-accent" },
  paused: { label: "Paused", dot: "bg-amber-400", text: "text-amber-300" },
  archived: { label: "Archived", dot: "bg-ink-faint", text: "text-ink-faint" },
};

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
    >
      <path
        d="M5 11L11 5M11 5H6M11 5v5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A four-point star. Brightens with the card on hover. */
function StarMark() {
  return (
    <svg
      viewBox="0 0 12 12"
      aria-hidden="true"
      className="mt-[7px] h-2.5 w-2.5 shrink-0 text-accent opacity-50 transition-opacity duration-200 group-hover:opacity-100"
    >
      <path
        d="M6 0.5 L7.1 4.9 L11.5 6 L7.1 7.1 L6 11.5 L4.9 7.1 L0.5 6 L4.9 4.9 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const s = statusStyle[project.status];

  return (
    <article
      className="group relative flex flex-col rounded-xl border border-line bg-raised p-5
                 transition-colors duration-200 hover:border-line-bright
                 focus-within:border-line-bright sm:p-6"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex min-w-0 gap-2.5">
          <StarMark />
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-ink-dim">{project.tagline}</p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs text-ink-faint">{project.year}</span>
      </div>

      <p className="mb-5 text-sm leading-relaxed text-ink-dim">{project.description}</p>

      <div className="mt-auto space-y-4">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-line bg-base px-2 py-0.5 font-mono text-[11px] text-ink-dim"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
          <span className={`flex items-center gap-1.5 font-mono text-[11px] ${s.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
            {s.label}
          </span>

          <div className="flex items-center gap-4">
            {project.demo && (
              <a
                href={project.demo}
                // An internal demo should not open a new tab; an external one should.
                {...(project.demo.startsWith("/")
                  ? {}
                  : { target: "_blank", rel: "noreferrer noopener" })}
                className="group/link flex items-center gap-1 text-sm text-ink transition-colors hover:text-accent
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {project.demo.startsWith("/") ? "Open" : "Demo"} <ArrowIcon />
              </a>
            )}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link flex items-center gap-1 text-sm text-ink-dim transition-colors hover:text-accent
                           focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Code <ArrowIcon />
              </a>
            ) : (
              <span className="font-mono text-[11px] text-ink-faint">private</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
