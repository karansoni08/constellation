import type { Metadata } from "next";
import Link from "next/link";
import Workbench from "@/components/ariadne/Workbench";
import manifest from "@/data/ariadne-reports.json";
import sampleModel from "@/data/ariadne-model.json";
import realModels from "@/data/ariadne-models.json";
import type { Manifest, PickerEntry } from "@/lib/ariadne/reports";
import type { ThreatModel } from "@/lib/ariadne/types";

export const metadata: Metadata = {
  title: "Ariadne — attack-path threat model",
  description:
    "A penetration test report read as one connected attack scenario, with every claim traced back to the span of source text it came from.",
};

const model = sampleModel as unknown as ThreatModel;
const { reports } = manifest as unknown as Manifest;

/* Models produced by `ariadne batch`, bundled in by tools/sync_to_site.py and
   keyed by source_name. A report is "processed" when a model exists for it, so
   the picker reflects what has actually been run rather than a hand-kept list. */
const built = realModels as unknown as Record<string, ThreatModel>;

const models: Record<string, ThreatModel> = {
  [model.source_name]: model,
  ...built,
};

/* The synthetic sample leads: it is the one report whose expected output is
   known, so it is the honest place to see what the tool claims to do. */
const entries: PickerEntry[] = [
  {
    file: model.source_name,
    title: "ACME Retail Customer Portal",
    bytes: model.source_chars,
    chars: model.source_chars,
    sha256: "",
    source: "",
    publisher: "synthetic",
    extracted_ok: true,
    finding_ids_seen: model.findings.length,
    processed: true,
    synthetic: true,
  },
  ...reports.map((r) => ({ ...r, processed: r.file in built })),
];

export default function AriadnePage() {
  return (
    <main className="mx-auto w-full max-w-[88rem] px-5 pb-24 pt-14 sm:px-8 lg:px-12 sm:pt-20">
      <Link
        href="/"
        className="font-mono text-xs text-ink-faint underline-offset-4 transition-colors hover:text-accent hover:underline"
      >
        ← Constellation
      </Link>

      <header className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end">
        <div>
          <h1 className="text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
            Ariadne
          </h1>
          <p className="mt-4 font-mono text-sm text-thread">
            The thread through the labyrinth.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-dim">
            Most tools grade each finding on its own — a medium here, a high there,
            sorted by severity. But an attacker doesn&apos;t read a report as a list;
            they read it as a route. Ariadne infers where one weakness hands an attacker
            the access the next one needs, then computes the real paths to what matters.
          </p>
        </div>

        <aside className="rounded-xl border border-line bg-raised p-4 font-mono text-[11px] leading-relaxed text-ink-faint">
          <p className="mb-2 uppercase tracking-wider text-ink-dim">Where this stands</p>
          <p>
            Ingestion, CVSS 4.0 scoring, the graph, prioritisation and the grounding
            check are built and tested. Catalog ID validation, EPSS/KEV lookup, the
            LLM-as-judge grounding stage and the evaluation harness are not.
          </p>
          <p className="mt-2">
            Treat the numbers as a demonstration of the method, not a measured result.
          </p>
        </aside>
      </header>

      <div className="mt-12">
        <Workbench entries={entries} models={models} />
      </div>
    </main>
  );
}
