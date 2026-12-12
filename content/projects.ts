import { badFileCrashes, badFiles } from "./bad-files";
import { summarizeInjection } from "./injection";

/**
 * Single source for project data. Pages and components read from here,
 * so changing a metric in this file updates it everywhere.
 */
export type Metric = {
  id: string;
  label: string;
  baseline: number;
  reranked: number;
  unit: "score" | "seconds";
  digits: number;
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  result?: string;
  stack: readonly string[];
  liveUrl: string;
  githubUrl: string;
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

export const projects = {
  rag: {
    slug: "rag-assistant",
    title: "Personal AI Knowledge Assistant",
    kind: "RAG",
    summary:
      "Ask questions about your own files and get answers that cite their sources. I wrote the retrieve, prompt, and generate steps by hand in plain Python, with no framework chains. It reads 13 file types.",
    result: "Re-ranking lifted answer relevance from 0.854 to 0.902. It costs about 50 ms at p95.",
    stack: ["Python", "FAISS", "MiniLM embeddings", "cross-encoder re-ranker", "gpt-oss-120b on Groq", "Streamlit", "pytest", "GitHub Actions"],
    liveUrl: "https://personal-ai-knowledge-assistant-using-rag.streamlit.app/",
    githubUrl:
      "https://github.com/mukundnaramesh2605/Personal-AI-Knowledge-Assistant-using-Retrieval-Augmented-Generation-RAG-",
  },
  repoPolisher: {
    slug: "repo-polisher",
    title: "Repo Polisher",
    kind: "AI Agent",
    summary:
      "An agent that reads a GitHub repo, then drafts README fixes, a LinkedIn blurb, and resume bullets. It checks its own draft for unsupported numbers and broken structure.",
    stack: ["Python", "LangChain agent", "gpt-oss-120b on Groq", "qwen2.5:7b on Ollama", "Streamlit"],
    liveUrl: "https://repo-polisher-mukundanramesh26.streamlit.app/",
    githubUrl: "https://github.com/mukundnaramesh2605/repo-polisher",
  },
} as const satisfies Record<string, Project>;

const injection = summarizeInjection("after");

export const heroStats = [
  {
    value: ragMetrics.find((m) => m.id === "relevance")!.reranked.toFixed(3),
    label: "answer relevance",
  },
  { value: `${injection.obeyed} / ${injection.runs}`, label: "injection runs obeyed" },
  { value: `${badFiles.length}`, label: `broken or tricky files, ${badFileCrashes} crashes` },
] as const;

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
