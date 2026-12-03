"use client";

import { useState } from "react";
import AttackGraph from "./AttackGraph";
import Detail from "./Detail";
import type { ThreatModel } from "@/lib/ariadne/types";
import { toMarkdown } from "@/lib/ariadne/layout";

const SEV: Record<string, string> = {
  Critical: "text-red-300",
  High: "text-orange-300",
  Medium: "text-amber-300",
  Low: "text-emerald-300",
  None: "text-ink-faint",
};

export default function Explorer({ model }: { model: ThreatModel }) {
  const [selected, setSelected] = useState<string | null>(null);
  const current = model.findings.find((f) => f.finding.id === selected) ?? null;

  function download() {
    const blob = new Blob([toMarkdown(model)], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `threat-model-${model.source_name.replace(/\.[^.]+$/, "")}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-5">
      <AttackGraph model={model} selected={selected} onSelect={setSelected} />

      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-xl border border-line bg-raised">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
              Findings, by priority
            </p>
            <button
              type="button"
              onClick={download}
              className="rounded-md border border-line px-2.5 py-1 font-mono text-[11px] text-ink-dim transition-colors hover:border-line-bright hover:text-thread"
            >
              download .md
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">
                  <th className="px-4 py-2 font-normal">id</th>
                  <th className="px-2 py-2 font-normal">finding</th>
                  <th className="px-2 py-2 text-right font-normal">cvss</th>
                  <th className="px-2 py-2 text-right font-normal">paths</th>
                  <th className="px-4 py-2 text-right font-normal">prio</th>
                </tr>
              </thead>
              <tbody>
                {model.findings.map((s) => {
                  const active = s.finding.id === selected;
                  const unverified = Object.values(s.finding.evidence).some(
                    (e) => e.verified === false,
                  );
                  return (
                    <tr
                      key={s.finding.id}
                      onClick={() => setSelected(active ? null : s.finding.id)}
                      className={`cursor-pointer border-t border-line transition-colors ${
                        active ? "bg-thread/10" : "hover:bg-base"
                      }`}
                    >
                      <td className="px-4 py-2.5 font-mono text-[11px] text-thread">
                        {s.finding.id}
                      </td>
                      <td className="px-2 py-2.5">
                        <span className="text-ink">{s.finding.title}</span>
                        {unverified && (
                          <span
                            className="ml-1.5 font-mono text-[10px] text-amber-300"
                            title="Some evidence could not be verified"
                          >
                            !
                          </span>
                        )}
                      </td>
                      <td
                        className={`px-2 py-2.5 text-right font-mono text-xs ${
                          SEV[s.cvss_severity] ?? "text-ink"
                        }`}
                      >
                        {s.cvss_score.toFixed(1)}
                      </td>
                      <td className="px-2 py-2.5 text-right font-mono text-xs text-ink-dim">
                        {s.paths_through}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono text-xs text-ink">
                        {s.priority.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          {current ? (
            <Detail s={current} />
          ) : (
            <div className="rounded-xl border border-dashed border-line bg-raised px-5 py-12 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
                Nothing selected
              </p>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-dim">
                Pick a node in the graph or a row in the table. Its paths light up, and
                every claim shows the span of the report it came from.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
