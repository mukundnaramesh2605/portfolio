import type { MDXComponents } from "mdx/types";
import { Step } from "@/components/case-study/step";
import { Todo } from "@/components/case-study/todo";

/** Styles for the case studies, plus the components every one of them uses. */
const components: MDXComponents = {
  h3: (props) => <h3 className="mt-16 font-display text-3xl leading-tight font-semibold first:mt-0 lg:text-4xl" {...props} />,
  p: (props) => <p className="mt-4 max-w-[66ch] text-lg first:mt-0" {...props} />,
  ul: (props) => <ul className="mt-6 max-w-[66ch] list-disc space-y-4 pl-5 text-lg first:mt-0 marker:text-gold" {...props} />,
  strong: (props) => <strong className="font-semibold" {...props} />,
  code: (props) => <code className="font-mono text-[0.85em] whitespace-nowrap" {...props} />,
  Step,
  Todo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
