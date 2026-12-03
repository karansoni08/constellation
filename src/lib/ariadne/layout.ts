import type { Edge, ThreatModel } from "./types";

export type Node = { id: string; x: number; y: number; layer: number };

export const NODE_R = 9;

/**
 * Assign each finding a layer: how many steps an attacker needs to reach it.
 *
 * Relaxation rather than a topological sort, because the graph is not
 * guaranteed acyclic — two findings can each enable the other. The round cap is
 * what stops a cycle spinning forever.
 */
export function layerNodes(model: ThreatModel): Map<string, number> {
  const ids = model.findings.map((f) => f.finding.id);
  const layer = new Map<string, number>(
    ids.map((id) => [id, model.entry_points.includes(id) ? 0 : -1]),
  );
  const preds = new Map<string, string[]>(ids.map((id) => [id, []]));
  for (const e of model.edges) preds.get(e.dst)?.push(e.src);

  for (let round = 0; round < ids.length + 1; round++) {
    let changed = false;
    for (const id of ids) {
      const parents = (preds.get(id) ?? [])
        .map((p) => layer.get(p) ?? -1)
        .filter((l) => l >= 0);
      if (!parents.length) continue;
      const next = Math.max(...parents) + 1;
      if (next > (layer.get(id) ?? -1)) {
        layer.set(id, next);
        changed = true;
      }
    }
    if (!changed) break;
  }

  // Anything unreachable from an entry point still has to be drawn somewhere.
  for (const id of ids) if ((layer.get(id) ?? -1) < 0) layer.set(id, 0);
  return layer;
}

export function positionNodes(model: ThreatModel, width: number, height: number): Node[] {
  const layer = layerNodes(model);
  const byLayer = new Map<number, string[]>();
  for (const [id, l] of layer) {
    if (!byLayer.has(l)) byLayer.set(l, []);
    byLayer.get(l)!.push(id);
  }
  for (const list of byLayer.values()) list.sort();

  const maxLayer = Math.max(...byLayer.keys());
  const padX = 70;
  const usableW = width - padX * 2;

  const nodes: Node[] = [];
  for (const [l, ids] of [...byLayer.entries()].sort((a, b) => a[0] - b[0])) {
    const x = maxLayer === 0 ? width / 2 : padX + (usableW * l) / maxLayer;
    ids.forEach((id, i) => {
      nodes.push({ id, x, y: (height * (i + 1)) / (ids.length + 1), layer: l });
    });
  }
  return nodes;
}

/** A gentle S-curve, so the links read as threads rather than wiring. */
export function edgePath(a: Node, b: Node): string {
  const dx = Math.max(34, Math.abs(b.x - a.x) * 0.5);
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

export function edgeKey(e: Edge): string {
  return `${e.src}->${e.dst}`;
}

/** Turn a threat model into the Markdown report offered for download. */
export function toMarkdown(model: ThreatModel): string {
  const lines: string[] = [
    `# Threat model — ${model.source_name}`,
    "",
    `Generated ${model.generated_at} · ${model.findings.length} findings · ` +
      `${model.paths.length} attack paths · ${Math.round(model.grounding_rate * 100)}% of ` +
      `evidence spans verified`,
    "",
    "## Minimum fix set",
    "",
    `Fixing **${model.minimum_fix_set.join(", ")}** breaks ` +
      `${Math.round(model.paths_broken * 100)}% of all attack paths.`,
    "",
    "## Attack paths",
    "",
  ];

  for (const p of model.paths) {
    lines.push(`- ${p.nodes.join(" → ")} (peak CVSS ${p.peak_score.toFixed(1)})`);
  }

  lines.push("", "## Findings, in priority order", "");
  lines.push("| ID | Title | CVSS | Paths | Priority | STRIDE | CWE | ATT&CK |");
  lines.push("|---|---|---|---|---|---|---|---|");
  for (const s of model.findings) {
    const f = s.finding;
    lines.push(
      `| ${f.id} | ${f.title} | ${s.cvss_score.toFixed(1)} ${s.cvss_severity} | ` +
        `${s.paths_through} | ${s.priority.toFixed(2)} | ${f.stride} | ` +
        `${f.cwe_id ?? "—"} | ${f.attack_technique ?? "—"} |`,
    );
  }

  lines.push("", "## Detail", "");
  for (const s of model.findings) {
    const f = s.finding;
    lines.push(`### ${f.id} — ${f.title}`, "");
    lines.push(`**Asset:** ${f.asset}  `);
    lines.push(`**CVSS 4.0:** ${s.cvss_score.toFixed(1)} ${s.cvss_severity} \`${s.cvss_vector}\`  `);
    lines.push(`**Requires:** ${f.preconditions.join(", ") || "nothing"}  `);
    lines.push(`**Grants:** ${f.postconditions.join(", ") || "nothing"}`, "");
    lines.push(f.description, "");
    if (f.mitigations.length) {
      lines.push("**Mitigations**", "");
      for (const m of f.mitigations) lines.push(`- ${m}`);
      lines.push("");
    }
    const unverified = Object.entries(f.evidence).filter(([, e]) => e.verified === false);
    if (unverified.length) {
      lines.push(
        `> ⚠ Unverified: ${unverified.map(([k]) => k).join(", ")} — the cited text ` +
          `could not be found in the source.`,
        "",
      );
    }
  }

  if (model.warnings.length) {
    lines.push("## Warnings", "");
    for (const w of model.warnings) lines.push(`- ${w}`);
    lines.push("");
  }

  return lines.join("\n");
}
