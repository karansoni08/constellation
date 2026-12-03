import type { Metadata } from "next";
import Link from "next/link";
import Explorer from "@/components/ariadne/Explorer";
import raw from "@/data/ariadne-model.json";
import type { ThreatModel } from "@/lib/ariadne/types";

const model = raw as unknown as ThreatModel;

export const metadata: Metadata = {
  title: "Ariadne — attack-path threat model",
  description:
    "A penetration test report read as one connected attack scenario, with every claim traced back to the span of source text it came from.",
};

export default function AriadnePage() {
  const paths = model.paths.length;
  const fixes = model.minimum_fix_set.length;

  return (
    <main className="mx-auto w-full max-w-5xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <Link
        href="/"
        className="font-mono text-xs text-ink-faint underline-offset-4 transition-colors hover:text-accent hover:underline"
      >
        ← Constellation
      </Link>

      <h1 className="mt-7 text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
        Ariadne
      </h1>
      <p className="mt-4 font-mono text-sm text-thread">
        The thread through the labyrinth.
      </p>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-dim">
        Most tools grade each finding on its own — a medium here, a high there, sorted
        by severity. But an attacker doesn&apos;t read a report as a list; they read it
        as a route. Ariadne infers where one weakness hands an attacker the access the
        next one needs, then computes the real paths to what matters.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat value={String(model.findings.length)} label="findings" />
        <Stat value={String(paths)} label="attack paths" />
        <Stat
          value={`${fixes}`}
          label={`fixes break ${Math.round(model.paths_broken * 100)}%`}
          accent
        />
        <Stat
          value={`${Math.round(model.grounding_rate * 100)}%`}
          label="evidence verified"
        />
      </div>

      <section className="mt-12">
        <h2 className="mb-1 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          The minimum fix set
        </h2>
        <p className="mb-4 max-w-2xl text-sm leading-relaxed text-ink-dim">
          The smallest set of findings whose repair breaks the largest share of attack
          paths — greedy set cover, so near-optimal rather than provably optimal. Fixing{" "}
          <span className="font-mono text-jewel">
            {model.minimum_fix_set.join(" and ")}
          </span>{" "}
          severs every route from the internet to the crown jewels. Neither is the
          highest-severity finding in the report.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Attack graph
        </h2>
        <Explorer model={model} />
      </section>

      <section className="mt-12">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          Paths from the internet to the crown jewels
        </h2>
        <ul className="space-y-1.5 font-mono text-xs text-ink-dim">
          {model.paths.map((p) => (
            <li key={p.nodes.join()} className="flex flex-wrap items-center gap-1.5">
              {p.nodes.map((n, i) => (
                <span key={n} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-thread">→</span>}
                  <span className="text-ink">{n}</span>
                </span>
              ))}
              <span className="text-ink-faint">· peak CVSS {p.peak_score.toFixed(1)}</span>
            </li>
          ))}
        </ul>
      </section>

      {model.warnings.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
            What the pipeline distrusts about its own output
          </h2>
          <ul className="space-y-1.5 rounded-xl border border-line bg-raised p-4 font-mono text-[11px] leading-relaxed text-ink-dim">
            {model.warnings.map((w) => (
              <li key={w}>— {w}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-14 border-t border-line pt-6">
        <p className="font-mono text-[11px] leading-relaxed text-ink-faint">
          Source: {model.source_name} ({model.source_chars.toLocaleString()} chars) ·
          generated {model.generated_at}
          <br />
          This report is synthetic, written so the pipeline can be shown end to end
          without redistributing a third party&apos;s confidential document. CVSS 4.0
          scores are computed in code from extracted metrics, never produced by a model.
        </p>
      </footer>
    </main>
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
      <p
        className={`font-mono text-2xl ${accent ? "text-jewel" : "text-ink"}`}
      >
        {value}
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-faint">
        {label}
      </p>
    </div>
  );
}
