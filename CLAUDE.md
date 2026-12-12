# Portfolio: project constitution

Personal portfolio for Mukundan Ramesh, Applied AI Engineer. It has to pass a 10-second recruiter scan above the fold, then convince a technical hiring manager through 2 to 4 documented, deployed, evaluated case studies. The requirements are in `SPEC.md`.

## Stack

- Astro 7, static output, npm, Node 22.23.4 or newer (CI uses `.nvmrc`)
- Tailwind CSS 4 through `@tailwindcss/vite`, with color tokens in `src/styles/global.css`
- Content collections in `src/content.config.ts` (`astro/zod`) and MDX
- React only for interactive widgets in `src/components/demos`, loaded with `client:visible`
- Pagefind for search, Satori and sharp for share images, SVG diagrams from `src/data/diagrams.ts`
- Hosted on Vercel. Pushing to `main` deploys the live site.

## Commands

- `npm run dev`: local server on port 3000
- `npm run check`: types and color contrast
- `npm run build`: static build plus the search index
- `npm run test:e2e`: Playwright and axe against the build (`PLAYWRIGHT_CHANNEL=chrome` uses installed Chrome)
- `npm run verify`: all three above
- `npm run lighthouse`: mobile Lighthouse, 95 or better in every category
- `npm run check:demos`: opens all five live demos and wakes them if asleep

Always start the preview server with `--ignore-lock`. Without it, Astro 7 moves the server to the background when an agent runs it, and Playwright and Lighthouse then fail to start.

## Rules

- Never invent a metric, client, year or quote. Use a visible `TODO:` and list it for the owner.
- Never put a phone number on a web page. A test checks for this. The resume PDF in `public/` may have it (owner decision, 12 Dec 2026).
- The only contact details on the site are email and LinkedIn. The owner asked for this.
- No em dashes in copy. Plain words, short sentences, no hype.
- Share images show words only, no numbers. The owner asked for this.
- No location or relocation preference anywhere on the site. The owner asked for this too.
- Identity, links, stack and stats live in `src/data/profile.ts`. Never hardcode them in a component.
- Ship no client JavaScript by default. Justify every `client:*` directive.
- TypeScript strict, no `any`. Never commit secrets or `.env` files.
- Keep commits small and say why. Commit and push only when the owner asks.

## Done means

`npm run verify` passes on desktop (1440 px) and mobile (390 px).
