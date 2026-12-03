import { formatBytes, type PickerEntry } from "@/lib/ariadne/reports";

/**
 * Shown for a report that has been ingested but not yet extracted.
 *
 * Ingestion is deterministic and runs locally; extraction needs a model. Rather
 * than fake a result, this says exactly what is known, what is missing, and the
 * one command that closes the gap.
 */
export default function NotProcessed({ entry }: { entry: PickerEntry }) {
  const command = `ariadne model input/${entry.file} --provider anthropic --out out/${entry.file.replace(/\.[^.]+$/, "")}.json`;

  return (
    <div className="rounded-xl border border-line bg-raised p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight text-ink">{entry.title}</h3>
          <p className="mt-1 font-mono text-xs text-ink-faint">{entry.file}</p>
        </div>
        <span className="shrink-0 rounded-md border border-amber-500/40 bg-amber-500/5 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
          not yet modelled
        </span>
      </div>

      <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 font-mono text-[11px] sm:grid-cols-4">
        <Row label="publisher" value={entry.publisher} />
        <Row label="size" value={formatBytes(entry.bytes)} />
        <Row
          label="text extracted"
          value={entry.chars ? `${entry.chars.toLocaleString()} chars` : "—"}
        />
        <Row
          label="finding ids seen"
          value={
            entry.finding_ids_seen !== undefined ? String(entry.finding_ids_seen) : "—"
          }
        />
      </dl>

      <p className="mb-4 text-sm leading-relaxed text-ink-dim">
        This report has been <span className="text-ink">ingested</span> — the PDF parses,
        the text came out clean, and character offsets are stable, which is everything
        the deterministic half of the pipeline needs. What it does not have yet is an{" "}
        <span className="text-ink">extraction</span>: deciding what each finding requires
        and grants is a language task, and that needs a model run.
      </p>

      <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-ink-faint">
        To model it
      </p>
      <pre className="mb-4 overflow-x-auto rounded-lg border border-line bg-base p-3 font-mono text-[11px] leading-relaxed text-thread">
        {command}
      </pre>
      <p className="mb-5 text-xs leading-relaxed text-ink-faint">
        Requires <span className="font-mono text-ink-dim">ANTHROPIC_API_KEY</span> in{" "}
        <span className="font-mono text-ink-dim">.env</span>. Or process every report in
        the folder at once with{" "}
        <span className="font-mono text-ink-dim">ariadne batch</span>.
      </p>

      <div className="flex flex-wrap items-center gap-4 border-t border-line pt-4">
        <a
          href={entry.source}
          target="_blank"
          rel="noreferrer noopener"
          className="font-mono text-[11px] text-ink-dim underline-offset-4 transition-colors hover:text-thread hover:underline"
        >
          original PDF ↗
        </a>
        <span className="font-mono text-[10px] text-ink-faint">
          sha256 {entry.sha256.slice(0, 16)}…
        </span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-ink-faint">{label}</dt>
      <dd className="mt-0.5 text-ink">{value}</dd>
    </div>
  );
}
