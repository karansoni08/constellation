"use client";

import { useMemo, useState } from "react";
import { visibleProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import EmptyState from "./EmptyState";

export default function Hub() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const isEmpty = visibleProjects.length === 0;
  /* Search and tag filters only earn their space once there is enough to sift
     through. With a handful of projects every tag reads "1" and the controls are
     just furniture. They come back on their own as the list grows. */
  const showControls = visibleProjects.length >= 4;

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of visibleProjects) {
      for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name, count]) => ({ name, count }));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visibleProjects.filter((p) => {
      const matchesTag = !tag || p.tags.includes(tag);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [query, tag]);

  return (
    <section id="projects" className="mx-auto w-full max-w-[88rem] px-5 pb-24 sm:px-8 lg:px-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Projects
          {showControls && (
            <span className="ml-2 normal-case tracking-normal text-ink-dim">
              {results.length} of {visibleProjects.length}
            </span>
          )}
        </h2>

        {showControls && (
          <label className="relative sm:w-64">
            <span className="sr-only">Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="w-full rounded-lg border border-line bg-raised py-2 pl-3 pr-3 text-sm text-ink
                         placeholder:text-ink-faint transition-colors
                         focus:border-accent-dim focus:outline-none"
            />
          </label>
        )}
      </div>

      {showControls && tags.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTag(null)}
            aria-pressed={tag === null}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors
              ${
                tag === null
                  ? "border-accent-dim bg-accent-dim/20 text-accent"
                  : "border-line bg-raised text-ink-dim hover:border-line-bright hover:text-ink"
              }`}
          >
            all
          </button>
          {tags.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              onClick={() => setTag(tag === name ? null : name)}
              aria-pressed={tag === name}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors
                ${
                  tag === name
                    ? "border-accent-dim bg-accent-dim/20 text-accent"
                    : "border-line bg-raised text-ink-dim hover:border-line-bright hover:text-ink"
                }`}
            >
              {name}
              <span className="ml-1.5 text-ink-faint">{count}</span>
            </button>
          ))}
        </div>
      )}

      {isEmpty ? (
        <EmptyState />
      ) : results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-line bg-raised px-5 py-12 text-center text-sm text-ink-dim">
          Nothing matches <span className="font-mono text-ink">{query || tag}</span>.
        </p>
      )}
    </section>
  );
}
