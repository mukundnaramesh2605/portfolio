import { useState } from "react";
import { outcomeOf, outcomes, traces } from "@/data/rag-traces";
import { Segmented } from "./Segmented";

type Filter = "all" | "passed" | "failed";
const filters: readonly { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "passed", label: "Answered" },
  { value: "failed", label: "Failed" },
];

export default function EvalTraceExplorer() {
  const [mode, setMode] = useState<"baseline" | "reranked">("reranked");
  const [filter, setFilter] = useState<Filter>("all");
  const [activeId, setActiveId] = useState(traces[0].id);

  const passes = (trace: (typeof traces)[number]) => outcomeOf(trace[mode]) === "passed";
  const matching = (value: Filter) => traces.filter((trace) => value === "all" || passes(trace) === (value === "passed"));
  const visible = matching(filter);
  const active = visible.find((trace) => trace.id === activeId) ?? visible[0];
  const result = active[mode];
  const other = active[mode === "baseline" ? "reranked" : "baseline"];
  const outcome = outcomeOf(result);

  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-raised" data-testid="trace-explorer">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule px-4 py-3 lg:px-6">
        <div role="group" aria-label="Filter questions by result" className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className="label min-h-11 cursor-pointer rounded-md border border-rule px-3 hover:border-link aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {label} {matching(value).length}
            </button>
          ))}
        </div>
        <Segmented
          legend="Re-ranking"
          options={[
            { value: "baseline", label: "Off" },
            { value: "reranked", label: "On" },
          ]}
          value={mode}
          onChange={setMode}
        />
      </div>

      <div className="grid md:grid-cols-[15rem_minmax(0,1fr)]">
        <ul aria-label="Questions" className="max-h-56 overflow-y-auto border-b border-rule md:max-h-[34rem] md:border-r md:border-b-0">
          {visible.map((trace) => (
            <li key={trace.id} className="border-b border-rule last:border-b-0">
              <button
                type="button"
                aria-current={trace === active}
                onClick={() => setActiveId(trace.id)}
                className="flex min-h-11 w-full cursor-pointer gap-2 px-4 py-2.5 text-left text-sm leading-snug -outline-offset-2 hover:text-link aria-[current=true]:bg-paper aria-[current=true]:font-medium"
              >
                <span aria-hidden="true" className={`font-mono ${passes(trace) ? "text-pass" : "text-fail"}`}>
                  {passes(trace) ? "✓" : "✗"}
                </span>
                <span>
                  {trace.question}
                  <span className="sr-only">. {outcomes[outcomeOf(trace[mode])]}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="space-y-5 p-4 lg:p-6" data-testid="trace-detail">
          <div role="status">
            <p className={`label font-semibold ${outcome === "passed" ? "text-pass" : "text-fail"}`}>{outcomes[outcome]}</p>
            <p className="mt-1 text-lg leading-snug font-semibold">{active.question}</p>
          </div>

          <dl className="space-y-4 text-[0.9375rem]">
            <div>
              <dt className="text-sm text-soft">Answer</dt>
              <dd className="wrap-break-word">{result.answer.replaceAll("**", "")}</dd>
            </div>
            <div>
              <dt className="text-sm text-soft">Expected</dt>
              <dd>{active.expected}</dd>
            </div>
            <div>
              <dt className="text-sm text-soft">Evidence line in {active.sourceFile}</dt>
              <dd className="font-mono text-[0.8125rem] wrap-break-word">{active.evidence}</dd>
            </div>
          </dl>

          <div>
            <p className="text-sm text-soft">Retrieved chunks, best first</p>
            <ol className="label mt-1 space-y-1">
              {result.retrieved.map((source, index) => {
                const hit = index + 1 === result.hitRank;
                return (
                  <li key={index} className={`flex flex-wrap gap-x-2 ${hit ? "font-semibold text-pass" : ""}`}>
                    <span>{index + 1}</span>
                    <span className="break-all">{source}</span>
                    {hit && <span>holds the answer</span>}
                  </li>
                );
              })}
            </ol>
            {result.hitRank === null && <p className="label mt-1 text-fail">The chunk with the answer is not in the list.</p>}
          </div>

          <dl className="label grid grid-cols-2 gap-x-4 gap-y-2 border-t border-rule pt-4 sm:grid-cols-4">
            <div>
              <dt className="text-soft">Relevance</dt>
              <dd>{result.relevance.toFixed(2)}</dd>
            </div>
            <div>
              <dt className="text-soft">Faithfulness</dt>
              <dd>{result.faithfulness.toFixed(2)}</dd>
            </div>
            <div>
              <dt className="text-soft">Latency</dt>
              <dd>{result.seconds.toFixed(2)} s</dd>
            </div>
            <div>
              <dt className="text-soft">Re-ranking {mode === "baseline" ? "on" : "off"}</dt>
              <dd>{outcomeOf(other) === "passed" ? "answered" : "failed"}</dd>
            </div>
          </dl>
          {result.judge && <p className="text-sm text-soft">Judge: {result.judge}</p>}
        </div>
      </div>
    </div>
  );
}
