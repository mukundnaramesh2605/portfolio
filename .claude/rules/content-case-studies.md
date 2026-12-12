---
paths:
  - "src/content/**/*.{md,mdx}"
  - "src/content.config.ts"
  - "src/data/**"
---

# Case studies and writing

Every project in `src/content/projects` uses these seven sections, in this order. A test checks it.

1. The problem: the first three sentences give the problem, the cost of ignoring it, and the solution. Never open with the architecture.
2. Architecture
3. Evaluation: a baseline next to the final result
4. Decisions and tradeoffs: at least one `ADRCard`, including the price paid
5. Cost and latency: say "not measured" when it was not measured
6. Where it fails: real failures and how each one is handled
7. Reproduce it

- Every number must trace to a saved report in the project's own repo, or to the owner.
- `src/data/eval-traces` holds copies of real runs. Never edit one by hand or add an invented trace.
- The injection count before the fix is 9 of 12, not 8. `src/data/injection.ts` explains why.
- Do not describe the size of the demo knowledge base as a strength.
- Never write that all 17 test files were rejected. Some load, with or without a warning.
- Never call the latest career step a "gap" or a "break".
- No toy datasets (MNIST, Titanic, Iris) as flagship work.
