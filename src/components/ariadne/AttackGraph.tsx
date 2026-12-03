"use client";

import { useMemo } from "react";
import { NODE_R, edgeKey, edgePath, positionNodes } from "@/lib/ariadne/layout";
import type { ThreatModel } from "@/lib/ariadne/types";

const W = 1200;
const H = 380;

type Props = {
  model: ThreatModel;
  selected: string | null;
  onSelect: (id: string | null) => void;
};

export default function AttackGraph({ model, selected, onSelect }: Props) {
  const nodes = useMemo(() => positionNodes(model, W, H), [model]);
  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const scored = useMemo(
    () => new Map(model.findings.map((f) => [f.finding.id, f])),
    [model],
  );

  /* Every edge on a path running through the selected node. This is the
     interaction that makes the whole argument visible: one click shows how much
     of the attack surface a single finding is load-bearing for. */
  const { litEdges, litNodes } = useMemo(() => {
    const e = new Set<string>();
    const n = new Set<string>();
    if (!selected) return { litEdges: e, litNodes: n };
    for (const p of model.paths) {
      if (!p.nodes.includes(selected)) continue;
      p.nodes.forEach((id) => n.add(id));
      for (let i = 0; i < p.nodes.length - 1; i++) e.add(`${p.nodes[i]}->${p.nodes[i + 1]}`);
    }
    return { litEdges: e, litNodes: n };
  }, [model.paths, selected]);

  const fixSet = new Set(model.minimum_fix_set);

  return (
    <div className="rounded-xl border border-line bg-raised p-3 sm:p-4">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="Attack graph: findings as nodes, attacker steps as threads between them"
      >
        <defs>
          <marker
            id="ariadne-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
          </marker>
        </defs>

        {model.edges.map((e) => {
          const a = byId.get(e.src);
          const b = byId.get(e.dst);
          if (!a || !b) return null;
          const lit = litEdges.has(edgeKey(e));
          return (
            <g key={edgeKey(e)} className={lit ? "text-thread" : "text-line-bright"}>
              <title>
                {e.src} → {e.dst} · via {e.via.join(", ")}
                {e.justification ? ` · ${e.justification}` : ""}
              </title>
              <path
                d={edgePath(a, b)}
                fill="none"
                stroke="currentColor"
                strokeWidth={lit ? 2.1 : 1.2}
                strokeOpacity={selected && !lit ? 0.2 : 1}
                markerEnd="url(#ariadne-arrow)"
              />
            </g>
          );
        })}

        {nodes.map((n) => {
          const s = scored.get(n.id);
          const isEntry = model.entry_points.includes(n.id);
          const isJewel = model.crown_jewels.includes(n.id);
          const isSelected = selected === n.id;
          const dimmed = selected !== null && !litNodes.has(n.id);
          const fill = isJewel
            ? "var(--color-jewel)"
            : isEntry
              ? "var(--color-entry)"
              : "var(--color-thread)";
          // Radius carries priority, so the eye lands on what matters most.
          const r = NODE_R + (s ? s.priority * 7 : 0);

          return (
            <g
              key={n.id}
              transform={`translate(${n.x} ${n.y})`}
              opacity={dimmed ? 0.28 : 1}
              className="cursor-pointer focus:outline-none"
              onClick={() => onSelect(isSelected ? null : n.id)}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onSelect(isSelected ? null : n.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              aria-label={`${n.id}: ${s?.finding.title}`}
            >
              <title>
                {n.id} — {s?.finding.title} · CVSS {s?.cvss_score} · on {s?.paths_through} paths
              </title>
              {isSelected && (
                <circle r={r + 7} fill="none" stroke={fill} strokeOpacity="0.55" />
              )}
              {fixSet.has(n.id) && (
                <circle
                  r={r + 3.5}
                  fill="none"
                  stroke="var(--color-jewel)"
                  strokeDasharray="2 3"
                  strokeOpacity="0.85"
                />
              )}
              <circle r={r} fill={fill} fillOpacity={isSelected ? 1 : 0.82} />
              <text
                y={r + 13}
                textAnchor="middle"
                className="fill-ink-dim font-mono"
                style={{ fontSize: 9.5 }}
              >
                {n.id.replace(/^[A-Z]+-/, "")}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-3 font-mono text-[11px] text-ink-faint">
        <Key color="var(--color-entry)" label="entry point" />
        <Key color="var(--color-thread)" label="finding" />
        <Key color="var(--color-jewel)" label="crown jewel" />
        <span className="flex items-center gap-1.5">
          <svg width="12" height="12" aria-hidden="true">
            <circle
              cx="6"
              cy="6"
              r="5"
              fill="none"
              stroke="var(--color-jewel)"
              strokeDasharray="2 3"
            />
          </svg>
          minimum fix set
        </span>
        <span className="w-full sm:ml-auto sm:w-auto">
          size = priority · click a node to light its paths
        </span>
      </div>
    </div>
  );
}

function Key({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className="h-2.5 w-2.5 rounded-full"
        style={{ background: color }}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
