# Portfolio: specification

Adapted from the "AI/ML Engineer Portfolio Blueprint". Content lives in the files named here, so this document does not repeat it.

## Inputs

| What | Where | State |
| --- | --- | --- |
| Name, role, specialty, proof, links, stack, stats, experience | `src/data/profile.ts` | Done |
| RAG case study | `src/content/projects/rag-assistant.mdx` | Done |
| Repo Polisher case study | `src/content/projects/repo-polisher.mdx` | Needs the 120B run |
| Smaller projects | `src/data/more-projects.ts` | Done |
| Engineering notes | `src/content/writing/*.mdx` | Two published |
| Resume PDF | `public/Mukundan_Ramesh_Resume.pdf` | Published, supplied by the owner on 12 Dec 2026 |

## Pages

- `/`: hero, core stack, case studies and smaller projects, how I build and test, writing, experience and stats, contact
- `/projects` with a type filter, and `/projects/[slug]` with the seven sections
- `/writing` and `/writing/[slug]` with reading time, tags and BibTeX
- `/about`, `/rss.xml`, `/og/[slug].png`, a 404 page
- `/work/*` redirects to `/projects/*`, because the old addresses were shared

## Requirements

- Lighthouse 95 or better in every category on mobile, layout shift under 0.05
- axe: no violations, both themes
- Search on Cmd/Ctrl+K over projects and writing
- A trace explorer on saved eval runs, with pass and failure filters
- CI on every push, and a daily check of the live demos

## Where this differs from the blueprint

| Blueprint | Here | Why |
| --- | --- | --- |
| pnpm | npm | pnpm is not installed on the owner's machine |
| React command palette | Plain script in a `<dialog>` | Keeps React off every page that has no widget |
| `<ClientRouter />` | Normal page loads | Pages are small and need no router script |
| Mermaid | SVG drawn at build time | Same result, matches the theme, readable on phones |
| KaTeX | Left out | There is no math to render yet |
| Metric on share images | Words only | The owner asked for this |
| Location and work preference | Left out | The owner asked for this |
| Six homepage sections | A seventh, "I build like QA, and test like QA" | The owner asked for it. It is what sets the profile apart |
| Two or three projects | Two case studies, plus three smaller projects in a list | The owner asked for them. Each shows its limit next to its result |
| WebGPU demo | Left out | Marked optional |
| Cost per 1,000 queries | Tokens or "not measured" | Nobody has measured it |
