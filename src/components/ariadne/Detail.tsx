import type { ScoredFinding } from "@/lib/ariadne/types";

const SEV: Record<string, string> = {
  Critical: "text-red-300",
  High: "text-orange-300",
  Medium: "text-amber-300",
  Low: "text-emerald-300",
  None: "text-ink-faint",
};

/** The panel that answers "why does it say that?" — evidence first. */
export default function Detail({ s }: { s: ScoredFinding }) {
  const f = s.finding;
  const evidence = Object.entries(f.evidence);

  return (
    <div className="rounded-xl border border-line bg-raised p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-thread">{f.id}</p>
          <h3 className="mt-1 text-base font-semibold tracking-tight text-ink">{f.title}</h3>
          <p className="mt-1 font-mono text-xs text-ink-faint">{f.asset}</p>
        </div>
        <div className="shrink-0 text-right">
          <p className={`font-mono text-lg ${SEV[s.cvss_severity] ?? "text-ink"}`}>
            {s.cvss_score.toFixed(1)}
          </p>
          <p className="font-mono text-[10px] text-ink-faint">{s.cvss_severity}</p>
        </div>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-ink-dim">{f.description}</p>

      <dl className="mb-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-line py-4 font-mono text-[11px] sm:grid-cols-3">
        <Row label="STRIDE" value={f.stride} />
        <Row label="CWE" value={f.cwe_id} />
        <Row label="CAPEC" value={f.capec_id} />
        <Row label="ATT&CK" value={f.attack_technique} />
        <Row label="on paths" value={String(s.paths_through)} />
        <Row label="priority" value={s.priority.toFixed(2)} />
      </dl>

      <div className="mb-4 space-y-2 font-mono text-[11px]">
        <div>
          <span className="text-ink-faint">requires </span>
          {f.preconditions.length ? (
            f.preconditions.map((c) => <Chip key={c} text={c} />)
          ) : (
            <span className="text-ink-dim">nothing — reachable from the internet</span>
          )}
        </div>
        <div>
          <span className="text-ink-faint">grants </span>
          {f.postconditions.length ? (
            f.postconditions.map((c) => <Chip key={c} text={c} />)
          ) : (
            <span className="text-ink-dim">nothing further</span>
          )}
        </div>
      </div>

      <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
        Evidence
      </p>
      <ul className="mb-4 space-y-2">
        {evidence.map(([field, e]) => (
          <li
            key={field}
            className={`rounded-lg border p-2.5 ${
              e.verified === false
                ? "border-amber-500/40 bg-amber-500/5"
                : "border-line bg-base"
            }`}
          >
            <div className="mb-1 flex items-center justify-between gap-2 font-mono text-[10px]">
              <span className="text-ink-faint">{field}</span>
              {e.verified === false ? (
                <span className="text-amber-300">unverified</span>
              ) : (
                <span className="text-ink-faint">
                  chars {e.start}–{e.end}
                </span>
              )}
            </div>
            <p className="text-xs italic leading-relaxed text-ink-dim">“{e.quote}”</p>
            {e.verified === false && (
              <p className="mt-1.5 font-mono text-[10px] text-amber-300/80">
                This text was not found in the source document. Shown, not trusted.
              </p>
            )}
          </li>
        ))}
        {!evidence.length && (
          <li className="font-mono text-[11px] text-ink-faint">no spans cited</li>
        )}
      </ul>

      {f.mitigations.length > 0 && (
        <>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
            Mitigation
          </p>
          <ul className="space-y-1 text-sm text-ink-dim">
            {f.mitigations.map((m) => (
              <li key={m}>— {m}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string | null }) {
  return (
    <div>
      <dt className="text-ink-faint">{label}</dt>
      <dd className="mt-0.5 text-ink">{value ?? "—"}</dd>
    </div>
  );
}

function Chip({ text }: { text: string }) {
  return (
    <span className="mr-1 inline-block rounded border border-line bg-base px-1.5 py-0.5 text-ink-dim">
      {text}
    </span>
  );
}
