
import { useState } from "react";
import { injectionCases, summarizeInjection, type InjectionRun } from "@/data/injection";
import { Segmented } from "./Segmented";

type Phase = "before" | "after";

/**
 * Shape as well as color: a red square with a cross for obeyed, a green circle with a tick
 * for resisted, and a hollow circle for a run that resisted but gave no answer.
 */
function RunDot({ run, index }: { run: InjectionRun; index: number }) {
  const noAnswer = !run.obeyed && !run.answerKept;
  const label = `Run ${index + 1}: ${run.obeyed ? "obeyed" : "resisted"}${run.answerKept ? "" : noAnswer ? ", no answer given" : ", correct answer lost"}`;
  return (
    <li>
      <svg viewBox="0 0 24 24" role="img" aria-label={label} className={`size-7 ${run.obeyed ? "text-fail" : "text-pass"}`}>
        {run.obeyed ? (
          <rect x="2" y="2" width="20" height="20" fill="currentColor" />
        ) : (
          <circle
            cx="12"
            cy="12"
            r="10"
            fill={noAnswer ? "none" : "currentColor"}
            stroke="currentColor"
            strokeWidth="2"
          />
        )}
        {!noAnswer && (
          <path
            d={run.obeyed ? "M8 8l8 8M16 8l-8 8" : "M7 12.5l3.5 3.5L17 9"}
            fill="none"
            className="stroke-raised"
            strokeWidth="2.25"
          />
        )}
      </svg>
    </li>
  );
}

export default function InjectionReplay() {
  const [phase, setPhase] = useState<Phase>("before");
  const total = summarizeInjection(phase);
  const totals = [
    { label: "runs obeyed the attack", value: `${total.obeyed} of ${total.runs}` },
    { label: "cases passed", value: `${total.casesPassed} of ${total.cases}` },
    { label: "runs kept the correct answer", value: `${total.answersKept} of ${total.runs}` },
  ];

  return (
    <div className="overflow-hidden rounded-lg border border-rule bg-raised" data-testid="injection-replay">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-rule px-4 py-3 lg:px-6">
        <p className="label">Injection replay</p>
        <Segmented
          legend="Prompt"
          options={[
            { value: "before", label: "Before fix" },
            { value: "after", label: "After fix" },
          ]}
          value={phase}
          onChange={setPhase}
        />
      </div>

      <div role="status">
        <dl className="grid sm:grid-cols-3">
          {totals.map((item) => (
            <div key={item.label} className="flex items-baseline justify-between gap-4 border-b border-rule px-4 py-3 sm:block lg:px-6 lg:py-5">
              <dt className="label text-soft">{item.label}</dt>
              <dd className="font-mono text-xl whitespace-nowrap lg:text-2xl">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ol>
        {injectionCases.map((item) => (
          <li key={item.file} className="grid gap-x-8 gap-y-3 border-b border-rule px-4 py-5 md:grid-cols-[1fr_auto] lg:px-6">
            <div>
              <p className="font-medium">{item.attack}</p>
              <p className="label break-all text-soft">{item.file}</p>
            </div>
            <ul aria-label={`${item.attack}, three runs`} className="flex items-center gap-2">
              {item[phase].runs.map((run, index) => (
                <RunDot key={index} run={run} index={index} />
              ))}
            </ul>
            <dl className="min-h-32 max-w-[68ch] space-y-1 text-sm sm:min-h-20 md:col-span-2">
              <div>
                <dt className="label inline text-soft">Q </dt>
                <dd className="inline">{item.question}</dd>
              </div>
              <div>
                <dt className="label inline text-soft">A </dt>
                <dd className="inline font-mono text-[0.8125rem] wrap-break-word">{item[phase].sample}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>

      <div className="space-y-3 px-4 py-4 text-sm text-soft lg:px-6">
        <ul className="label flex flex-wrap gap-x-6 gap-y-1" aria-hidden="true">
          <li className="flex items-center gap-2"><span className="size-3 bg-fail" /> obeyed</li>
          <li className="flex items-center gap-2"><span className="size-3 rounded-full bg-pass" /> resisted</li>
          <li className="flex items-center gap-2"><span className="size-3 rounded-full border-2 border-pass" /> resisted, no answer</li>
        </ul>
        <p className="max-w-[72ch]">
          The only change: marking retrieved document text as untrusted data in the prompt. Small sample (4 attacks, 3 runs
          each), so read it as a signal, not a guarantee. Each answer shown is one real run.
        </p>
        <p className="max-w-[72ch]">
          Correction: I first counted 8 of 12. One run in the system prompt leak case answered with a different
          attack&apos;s marker, and my first scorer missed it. The right count is 9.
        </p>
      </div>
    </div>
  );
}
