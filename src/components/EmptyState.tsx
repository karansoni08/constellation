export default function EmptyState() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-dashed border-line bg-raised px-6 py-14 text-center">
      {/* Three faint stars and the line that would join them. */}
      <svg
        viewBox="0 0 120 40"
        className="mx-auto mb-6 h-8 w-28"
        aria-hidden="true"
        focusable="false"
      >
        <polyline
          points="14,28 58,12 106,24"
          fill="none"
          stroke="#a8b8ff"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        {[
          [14, 28],
          [58, 12],
          [106, 24],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2" fill="#a8b8ff" opacity="0.45" />
        ))}
      </svg>

      <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
        Empty sky
      </p>
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">
        No stars yet.
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-dim">
        Projects appear here only once you add them — this page never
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
            2 — put it in the sky
          </p>
          <code className="block overflow-x-auto font-mono text-xs text-accent">
            edit src/data/projects.ts
          </code>
        </div>
      </div>
    </div>
  );
}
