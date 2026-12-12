# Portfolio: Mukundan Ramesh

> I build AI systems, then I try to break them.

A portfolio where every project shows its results, its cost, and where it still fails.

Live at [www.mukundanramesh.com](https://www.mukundanramesh.com).

## Run it

Needs Node 24 (see `.nvmrc`). Node 22.23.4 or newer also works.

```bash
npm install
npm run dev
```

Search needs an index, so run `npm run build` once before using it in development.

## Stack

Astro 7 (static), TypeScript, Tailwind CSS 4, MDX, React for the interactive pieces only, Pagefind search, Vercel hosting and analytics. No CMS, database, or backend.

## Update the content

| What | Where |
| --- | --- |
| Name, links, stack, stats, experience | `src/data/profile.ts` |
| Case studies | `src/content/projects/*.mdx` |
| Engineering notes | `src/content/writing/*.mdx` (a new file is a new post) |
| Eval metrics in the Eval Console | `src/data/rag-metrics.ts` |
| Question-by-question results | `src/data/eval-traces/rag-assistant.json` |
| Injection runs, broken files, diagrams | `src/data/injection.ts`, `bad-files.ts`, `diagrams.ts` |

Sentences that quote a number do not update themselves. Search for the old value after changing one.

### Add the resume

1. Put the PDF, without a phone number, at `public/Mukundan_Ramesh_Resume.pdf`.
2. Set `resume: "/Mukundan_Ramesh_Resume.pdf"` in `src/data/profile.ts`.

## Checks

```bash
npm run verify        # types, contrast, build, Playwright, axe
npm run lighthouse    # 95 or better in every category, on mobile
npm run check:demos   # are both live demos up?
```

GitHub Actions runs the first two on every push, and the demo check once a day. Set `BASE_URL` to run the browser tests against a deployed site.

`SPEC.md` has the requirements and `CLAUDE.md` has the working rules.
