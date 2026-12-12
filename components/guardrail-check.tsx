import { runSummary, sampleReview } from "@/content/polisher-run";
import { SplitFlap } from "./split-flap";

const byHand = [
  "A false “missing evaluation” claim on a repo that has an eval table.",
  "Resume bullets written as if I built other people's repos.",
  "Vague claims with no number, which the number check cannot see.",
];

export function GuardrailCheck() {
  return (
    <div data-testid="guardrail-check">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <p className="flex items-center gap-4">
          <span className="font-mono text-4xl lg:text-5xl">
            <SplitFlap value={`${runSummary.passed} / ${runSummary.repos}`} />
          </span>
          <span className="label">passed all checks</span>
        </p>
        <p className="label text-soft">
          {runSummary.repos} repos · ~{runSummary.averageSeconds} s per review · {runSummary.unsupportedNumbers} unsupported
          numbers · run on qwen2.5:7b
        </p>
      </div>

      <div className="mt-10 border border-ink bg-raised">
        <div className="border-b border-ink px-4 py-3 lg:px-6">
          <p className="label uppercase">Sample review: {sampleReview.repo}, reviewed by itself</p>
        </div>
        <ul className="divide-y divide-rule">
          {sampleReview.checks.map((check) => {
            const passed = check.problems.length === 0;
            return (
              <li key={check.name} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-4 py-3 lg:px-6">
                <span className={`label w-12 font-semibold ${passed ? "text-pass" : "text-fail"}`}>{passed ? "PASS" : "FAIL"}</span>
                <span>{check.name}</span>
                {!passed && <span className="label w-full text-fail sm:ml-auto sm:w-auto">{check.problems.join("; ")}</span>}
              </li>
            );
          })}
        </ul>
        <details className="group border-t border-ink">
          <summary className="label flex min-h-12 cursor-pointer list-none items-center justify-between px-4 hover:text-link lg:px-6 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">View sample review</span>
            <span className="hidden group-open:inline">Hide sample review</span>
            <span aria-hidden="true" className="text-xl text-link">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">-</span>
            </span>
          </summary>
          <div className="space-y-6 border-t border-rule px-4 py-6 lg:px-6">
            <p className="text-sm text-soft">Unedited output, written in {sampleReview.seconds} seconds.</p>
            {sampleReview.sections.map((section) => (
              <section key={section.title}>
                <h3 className="font-medium">{section.title}</h3>
                {section.bullets.length > 0 && (
                  <ul className="mt-2 max-w-[70ch] list-disc space-y-1 pl-5">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.text && <p className="mt-2 max-w-[70ch]">{section.text}</p>}
              </section>
            ))}
          </div>
        </details>
      </div>

      <div className="mt-12 grid gap-y-8 md:grid-cols-[2fr_3fr] md:gap-x-12">
        <section>
          <h3 className="font-display text-2xl font-semibold">What the checks caught</h3>
          <p className="mt-3">{runSummary.structureFailures} structure failures. Each one had the wrong number of resume bullets.</p>
        </section>
        <section>
          <h3 className="font-display text-2xl font-semibold">What I caught by hand</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            {byHand.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
