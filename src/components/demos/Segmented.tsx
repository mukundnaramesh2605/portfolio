
import { useId } from "react";

type Props<T extends string> = {
  legend: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

/** A two-way switch built on radio buttons, so arrow keys and screen readers work as expected. */
export function Segmented<T extends string>({ legend, options, value, onChange }: Props<T>) {
  const name = useId();
  return (
    <fieldset className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <legend className="label float-left mr-3">{legend}</legend>
      <div className="flex overflow-hidden rounded-md border border-rule">
        {options.map((option) => (
          <label
            key={option.value}
            className="label flex min-h-11 min-w-14 cursor-pointer items-center justify-center px-3 hover:text-link has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-link"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
