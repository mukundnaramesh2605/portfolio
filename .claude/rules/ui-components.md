---
paths:
  - "src/components/**/*.{astro,tsx}"
  - "src/pages/**/*.astro"
  - "src/styles/**/*.css"
---

# UI

- Homepage order is fixed: hero, core stack, case studies, how I build and test, writing, experience and stats, contact.
- The hero holds the name, role, specialty, one measurable proof, two main actions, and inline links. No photo there.
- Core stack: 4 to 6 tools. No skill bars, no icon walls.
- Dark slate is the default theme, light is a saved choice. Run `npm run check:contrast` after changing a color.
- Sky blue text or a solid blue button means clickable. Do not use either for anything else.
- WCAG AA, visible focus, semantic landmarks, targets at least 44 px, no sideways scroll at 390 px.
- No splash screens, modals on load, chatbots, or scroll-jacking. Respect `prefers-reduced-motion`.
- Split-flap digits are only for the three proof stats.
- Widgets placed in MDX need a `not-prose` wrapper, so article styles do not reach them.
