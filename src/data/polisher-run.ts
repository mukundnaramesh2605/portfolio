import run from "./eval-traces/repo-polisher.json";

type Review = {
  seconds: number;
  unverified_numbers: string[];
  structure: string[];
  failing_metrics: string[];
  answer: string;
  passed: boolean;
};

const reviews = run as Record<string, Review>;
const all = Object.values(reviews);
const sampleUrl = "https://github.com/mukundnaramesh2605/repo-polisher";

export const runSummary = {
  repos: all.length,
  averageSeconds: Math.round(all.reduce((sum, r) => sum + r.seconds, 0) / all.length),
  unsupportedNumbers: all.reduce((sum, r) => sum + r.unverified_numbers.length, 0),
  passed: all.filter((r) => r.passed).length,
  structureFailures: all.filter((r) => r.structure.length > 0).length,
};

/** Splits the agent's Markdown answer into its "## " sections. */
function parseAnswer(answer: string) {
  return answer
    .split(/^## /m)
    .filter(Boolean)
    .map((block) => {
      const [title, ...lines] = block.trim().split("\n");
      const body = lines.filter(Boolean);
      return {
        title,
        bullets: body.filter((l) => l.startsWith("- ")).map((l) => l.slice(2)),
        text: body.filter((l) => !l.startsWith("- ")).join(" "),
      };
    });
}

const review = reviews[sampleUrl];

export const sampleReview = {
  repo: "repo-polisher",
  seconds: review.seconds,
  sections: parseAnswer(review.answer),
  checks: [
    { name: "Unsupported numbers", problems: review.unverified_numbers },
    { name: "Output structure", problems: review.structure },
    { name: "Zero results framed as strengths", problems: review.failing_metrics },
  ],
};
