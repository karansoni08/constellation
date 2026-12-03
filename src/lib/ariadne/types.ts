/**
 * Mirrors ariadne.schemas.ThreatModel. The generated JSON is the contract
 * between the Python pipeline and this page; keep the two in step.
 */

export type Evidence = {
  quote: string;
  start: number;
  end: number;
  verified: boolean | null;
};

export type Finding = {
  id: string;
  title: string;
  asset: string;
  description: string;
  stride: string;
  cwe_id: string | null;
  capec_id: string | null;
  attack_technique: string | null;
  cve_ids: string[];
  preconditions: string[];
  postconditions: string[];
  mitigations: string[];
  evidence: Record<string, Evidence>;
  crown_jewel: boolean;
};

export type ScoredFinding = {
  finding: Finding;
  cvss_score: number;
  cvss_severity: string;
  cvss_vector: string;
  paths_through: number;
  betweenness: number;
  exploit_signal: number;
  priority: number;
};

export type Edge = {
  src: string;
  dst: string;
  via: string[];
  justification: string;
  evidence: Evidence | null;
};

export type AttackPath = { nodes: string[]; peak_score: number };

export type ThreatModel = {
  source_name: string;
  source_chars: number;
  generated_at: string;
  findings: ScoredFinding[];
  edges: Edge[];
  entry_points: string[];
  crown_jewels: string[];
  paths: AttackPath[];
  minimum_fix_set: string[];
  paths_broken: number;
  grounding_rate: number;
  warnings: string[];
};
