import run from "./eval-traces/rag-assistant.json";

export type TraceRun = {
  answer: string;
  hitRank: number | null;
  retrieved: string[];
  relevance: number;
  faithfulness: number;
  judge: string | null;
  seconds: number;
  guardRefused: boolean;
  keywordOk: boolean;
};

export type Trace = {
  id: string;
  question: string;
  expected: string;
  sourceFile: string;
  evidence: string;
  baseline: TraceRun;
  reranked: TraceRun;
};

/** Every question in the saved eval runs, copied from the RAG repo's reports folder. */
export const traces: readonly Trace[] = run.questions;

export const outcomes = {
  passed: "Answered",
  refused: "Refused by the confidence cutoff",
  missed: "Source not retrieved",
  judged: "Marked off-topic by the judge",
} as const;

export type Outcome = keyof typeof outcomes;

/** A pass means the judge gave the answer full marks for relevance. */
export function outcomeOf(result: TraceRun): Outcome {
  if (result.relevance === 1) return "passed";
  if (result.guardRefused) return "refused";
  return result.hitRank === null ? "missed" : "judged";
}
