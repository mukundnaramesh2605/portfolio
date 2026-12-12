import { degree, path } from "@/content/site";

// The middle role carries the most detail, so it gets the widest column.
const spans = ["lg:col-span-3", "lg:col-span-5", "lg:col-span-4"];

export function PathTimeline() {
  return (
    <>
      <ol className="border-l border-ink lg:grid lg:grid-cols-12 lg:border-t lg:border-l-0">
        {path.map((step, index) => (
          <li
            key={step.dates}
            className={`relative pb-12 pl-6 before:absolute before:top-1.5 before:-left-[5px] before:size-[9px] before:bg-gold last:pb-0 lg:pt-8 lg:pr-10 lg:pb-0 lg:pl-0 lg:before:-top-[5px] lg:before:left-0 ${spans[index]}`}
          >
            <p className="label">{step.dates}</p>
            <h3 className="mt-3 font-display text-3xl leading-[1.05] font-semibold text-balance">{step.title}</h3>
            <p className="mt-2 font-medium">{step.place}</p>
            <ul className="mt-4 space-y-2 text-soft">
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="label mt-12 text-soft">{degree}</p>
    </>
  );
}
