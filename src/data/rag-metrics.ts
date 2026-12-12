/** The 41-question eval, without and with re-ranking. Changing a number here updates every page that shows it. */
export type Metric = {
  id: string;
  label: string;
  baseline: number;
  reranked: number;
  unit: "score" | "seconds";
  digits: number;
};

export const ragMetrics: readonly Metric[] = [
  { id: "hit-rate", label: "Hit rate@5", baseline: 0.927, reranked: 0.951, unit: "score", digits: 3 },
  { id: "relevance", label: "Answer relevance", baseline: 0.854, reranked: 0.902, unit: "score", digits: 3 },
  { id: "faithfulness", label: "Faithfulness", baseline: 1, reranked: 1, unit: "score", digits: 2 },
  { id: "latency", label: "p95 latency", baseline: 1.17, reranked: 1.22, unit: "seconds", digits: 2 },
];

export const ragEval = {
  questions: 41,
  judge: "gpt-oss-20b",
} as const;

export function formatMetric(metric: Metric, value: number) {
  return metric.unit === "seconds" ? `${value.toFixed(metric.digits)} s` : value.toFixed(metric.digits);
}

export function formatChange(metric: Metric) {
  const change = metric.reranked - metric.baseline;
  if (Math.abs(change) < 1e-9) return "0";
  const sign = change > 0 ? "+" : "-";
  return metric.unit === "seconds"
    ? `${sign}${Math.round(Math.abs(change) * 1000)} ms`
    : `${sign}${Math.abs(change).toFixed(metric.digits)}`;
}
