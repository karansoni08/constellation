"use client";

import { useState } from "react";
import Explorer from "./Explorer";
import NotProcessed from "./NotProcessed";
import { formatBytes, type PickerEntry } from "@/lib/ariadne/reports";
import type { ThreatModel } from "@/lib/ariadne/types";

type Props = {
  entries: PickerEntry[];
  /** Threat models keyed by report filename. Only processed reports appear. */
  models: Record<string, ThreatModel>;
};

export default function Workbench({ entries, models }: Props) {
  const processedFirst = [...entries].sort(
    (a, b) => Number(b.processed) - Number(a.processed) || a.title.localeCompare(b.title),
  );
  const [selected, setSelected] = useState(processedFirst[0]?.file ?? "");
  const entry = processedFirst.find((e) => e.file === selected) ?? processedFirst[0];
  const model = entry ? models[entry.file] : undefined;

  const processedCount = entries.filter((e) => e.processed).length;

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            Choose a report
          </h2>
          <p className="font-mono text-[11px] text-ink-faint">
            {entries.length} ingested · {processedCount} modelled
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Report to inspect"
          className="grid max-h-[22rem] gap-1.5 overflow-y-auto rounded-xl border border-line bg-raised p-2 sm:grid-cols-2"
        >
          {processedFirst.map((e) => {
            const active = e.file === selected;
            return (
              <button
                key={e.file}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(e.file)}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? "border-thread/60 bg-thread/10"
                    : "border-transparent hover:border-line-bright hover:bg-base"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    e.processed ? "bg-jewel" : "bg-ink-faint"
                  }`}
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-ink">{e.title}</span>
                  <span className="mt-0.5 block font-mono text-[10px] text-ink-faint">
                    {e.synthetic ? "synthetic" : e.publisher} ·{" "}
                    {e.chars ? `${(e.chars / 1000).toFixed(0)}k chars` : formatBytes(e.bytes)}
                    {e.processed ? " · modelled" : ""}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {entry && model ? (
        <ModelView model={model} entry={entry} />
      ) : entry ? (
        <NotProcessed entry={entry} />
      ) : null}
    </div>
  );
}

function ModelView({ model, entry }: { model: ThreatModel; entry: PickerEntry }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value={String(model.findings.length)} label="findings" />
        <Stat value={String(model.paths.length)} label="attack paths" />
        <Stat
          value={String(model.minimum_fix_set.length)}
          label={`fixes break ${Math.round(model.paths_broken * 100)}%`}
          accent
        />
        <Stat
          value={`${Math.round(model.grounding_rate * 100)}%`}
          label="evidence verified"
        />
      </div>

      <section>
        <h3 className="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          The minimum fix set
        </h3>
        <p className="max-w-2xl text-sm leading-relaxed text-ink-dim">
          The smallest set of findings whose repair breaks the largest share of attack
          paths — greedy set cover, so near-optimal rather than provably optimal. Fixing{" "}
          <span className="font-mono text-jewel">
            {model.minimum_fix_set.join(" and ")}
          </span>{" "}
          severs every route from the internet to the crown jewels. Neither is the
          highest-severity finding in the report.
        </p>
      </section>

      <Explorer model={model} />

      <section>
        <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Paths from the internet to the crown jewels
        </h3>
        <ul className="space-y-1.5 font-mono text-xs text-ink-dim">
          {model.paths.map((p) => (
            <li key={p.nodes.join()} className="flex flex-wrap items-center gap-1.5">
              {p.nodes.map((n, i) => (
                <span key={n} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-thread">→</span>}
                  <span className="text-ink">{n}</span>
                </span>
              ))}
              <span className="text-ink-faint">
                · peak CVSS {p.peak_score.toFixed(1)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {model.warnings.length > 0 && (
        <section>
          <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            What the pipeline distrusts about its own output
          </h3>
          <ul className="space-y-1.5 rounded-xl border border-line bg-raised p-4 font-mono text-[11px] leading-relaxed text-ink-dim">
            {model.warnings.map((w) => (
              <li key={w}>— {w}</li>
            ))}
          </ul>
        </section>
      )}

      <p className="border-t border-line pt-5 font-mono text-[11px] leading-relaxed text-ink-faint">
        Source: {model.source_name} ({model.source_chars.toLocaleString()} chars) ·
        generated {model.generated_at}
        {entry.synthetic && (
          <>
            <br />
            This report is synthetic, written so the pipeline can be shown end to end
            without redistributing a third party&apos;s document.
          </>
        )}
      </p>
    </div>
  );
}

function Stat({
  value,
  label,
  accent = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
}) {
  return (
    <div className="rounded-xl border border-line bg-raised px-4 py-3.5">
      <p className={`font-mono text-2xl ${accent ? "text-jewel" : "text-ink"}`}>{value}</p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
        {label}
      </p>
    </div>
  );
}
