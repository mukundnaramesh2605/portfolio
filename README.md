# Portfolio: Mukundan Ramesh

> I build AI systems, then I try to break them.

A personal portfolio where every project shows its build and its test report.

Live at [www.mukundanramesh.com](https://www.mukundanramesh.com).

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- MDX for the case studies
- Plain CSS for motion, with `prefers-reduced-motion` respected everywhere
- Vercel for hosting and analytics. No CMS, database, or backend

## Run it

Needs Node 24 (see `.nvmrc`). Node 20.19 or newer also works.

```bash
npm install
npm run dev
```

## Update the content

| What | Where |
| --- | --- |
| Project data and eval metrics | `content/projects.ts` |
| Bio, contact links, principles, timeline | `content/site.ts` |
| Case study text | `content/case-studies/*.mdx` |
| Architecture diagrams | `content/diagrams.ts` |
| Prompt injection runs | `content/injection.ts` |
| Broken-file results | `content/bad-files.ts` |
| Repo Polisher run | `content/repo-polisher-run.json` |

### Change a metric

Edit the number in `ragMetrics` in `content/projects.ts`:

```ts
{ id: "relevance", label: "Answer relevance", baseline: 0.854, reranked: 0.902, unit: "score", digits: 3 },
```

The hero counter, Eval Console, change column, and share image all update from it. Two things do not:

- Sentences that quote a number, in `result` in the same file, `content/site.ts`, and the case studies. Search for the old value.
- The expected values in `tests/interactions.spec.ts`. They are written out on purpose, so a metric cannot change without someone noticing.

### Add the resume

1. Save it as `public/Mukundan_Ramesh_Resume.pdf`, without a phone number.
2. Set `resume: "/Mukundan_Ramesh_Resume.pdf"` in `content/site.ts`.

Until then the site shows a visible TODO and the resume test is skipped.

## Quality gates

GitHub Actions runs these on every push and pull request:

| Gate | Command | Fails when |
| --- | --- | --- |
| Types and lint | `npm run typecheck`, `npm run lint` | Any error |
| Color contrast | `npm run check:contrast` | Any text color is below WCAG AA |
| Playwright and axe | `npm test` | A test fails, or axe finds any violation |
| Lighthouse, mobile | `npm run lighthouse` | Any category is below 95 on any page |

Run `npm run build` before the last two, because they test the production build. `npm test` also needs a browser: run `npx playwright install chromium` once, or set `PLAYWRIGHT_CHANNEL=chrome` to use your own Chrome.
