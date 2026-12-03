export default function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed border-line bg-raised px-6 py-14 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
        No projects yet
      </p>
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
        This is the front door. Nothing behind it so far.
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-dim">
        Projects appear here only once you add them — this hub never
        auto-lists your GitHub account.
      </p>

      <div className="mx-auto mt-7 max-w-md space-y-3 text-left">
        <div className="rounded-lg border border-line bg-base p-3">
          <p className="mb-1.5 font-mono text-[11px] text-ink-faint">
            1 — start a project
          </p>
          <code className="block overflow-x-auto font-mono text-xs text-accent">
            ~/Projects/_scripts/new-project.sh my-thing
          </code>
        </div>
        <div className="rounded-lg border border-line bg-base p-3">
          <p className="mb-1.5 font-mono text-[11px] text-ink-faint">
            2 — show it here
          </p>
          <code className="block overflow-x-auto font-mono text-xs text-accent">
            edit src/data/projects.ts
          </code>
        </div>
      </div>
    </div>
  );
}
