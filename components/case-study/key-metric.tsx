import { SplitFlap } from "../split-flap";

export function KeyMetric({ value, label }: { value: string; label: string }) {
  return (
    <p className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="font-mono text-4xl lg:text-5xl">
        <SplitFlap value={value} />
      </span>
      <span className="label">{label}</span>
    </p>
  );
}
