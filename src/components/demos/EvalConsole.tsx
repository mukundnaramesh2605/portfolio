
import { useEffect, useRef, useState } from "react";
import { formatChange, formatMetric, ragEval, ragMetrics, type Metric } from "@/data/rag-metrics";
import { Segmented } from "./Segmented";

const DURATION = 280;

function changeColor(metric: Metric) {
  if (metric.reranked === metric.baseline) return "text-soft";
  // Slower is a cost, so latency going up is amber, never green.
  return metric.unit === "seconds" ? "text-warn" : "text-pass";
}

/** Counts between two recorded values. The text in between is never announced. */
function AnimatedValue({ metric, target }: { metric: Metric; target: number }) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);

  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : DURATION;
    const startTime = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const progress = duration === 0 ? 1 : Math.min(Math.max(now - startTime, 0) / duration, 1);
      const value = progress === 1 ? target : start + (target - start) * (1 - (1 - progress) ** 3);
      from.current = value;
      setShown(value);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <>
      <span aria-hidden="true">{formatMetric(metric, shown)}</span>
      <span className="sr-only">{formatMetric(metric, target)}</span>
    </>
  );
}

export default function EvalConsole() {
  const [mode, setMode] = useState<"off" | "on">("on");
  const on = mode === "on";

  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-raised" data-testid="eval-console">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule px-4 py-3 lg:px-6">
        <p className="label">Eval report</p>
        <Segmented
          legend="Re-ranking"
          options={[
            { value: "off", label: "OFF" },
            { value: "on", label: "ON" },
          ]}
          value={mode}
          onChange={setMode}
        />
      </div>
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">RAG eval results with re-ranking {mode}</caption>
        <thead>
          <tr className="label text-soft">
            <th scope="col" className="w-[42%] px-4 pt-4 pb-2 font-normal lg:px-6">Metric</th>
            <th scope="col" className="pt-4 pb-2 text-right font-normal">Result</th>
            <th scope="col" className="px-4 pt-4 pb-2 text-right font-normal lg:px-6">Change</th>
          </tr>
        </thead>
        <tbody>
          {ragMetrics.map((metric) => (
            <tr key={metric.id} data-metric={metric.id} className="border-t border-rule">
              <th scope="row" className="px-4 py-4 leading-tight font-normal lg:px-6">{metric.label}</th>
              <td className="py-4 text-right font-mono text-xl whitespace-nowrap lg:text-3xl">
                <AnimatedValue metric={metric} target={on ? metric.reranked : metric.baseline} />
              </td>
              <td className={`px-4 py-4 text-right font-mono text-sm lg:px-6 ${on ? changeColor(metric) : "text-soft"}`}>
                {on ? formatChange(metric) : "baseline"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="label border-t border-rule px-4 py-3 text-soft lg:px-6">
        {ragEval.questions}-question golden set · LLM judge: {ragEval.judge} · gated in CI via pytest + GitHub Actions
      </p>
      <p role="status" className="sr-only">
        Re-ranking {mode}. {ragMetrics.map((m) => `${m.label} ${formatMetric(m, on ? m.reranked : m.baseline)}`).join(", ")}.
      </p>
    </div>
  );
}
