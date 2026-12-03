/** Mirrors input/manifest.json, produced by tools/index_reports.py. */

export type ReportMeta = {
  file: string;
  title: string;
  bytes: number;
  sha256: string;
  source: string;
  publisher: string;
  chars?: number;
  finding_ids_seen?: number;
  extracted_ok: boolean;
  note?: string;
};

export type Manifest = {
  source_repo: string;
  note: string;
  reports: ReportMeta[];
};

/** A report in the picker: manifest metadata plus whether a model exists. */
export type PickerEntry = ReportMeta & { processed: boolean; synthetic?: boolean };

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
