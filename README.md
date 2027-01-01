# takodana.dev

My portfolio and blog, at https://takodana.dev. A plain static site built with [Astro](https://astro.build).
GitHub Pages publishes it on every push to main (`.github/workflows/pages.yml`).

- Pages: `src/pages`. What the site says about me and my projects: `src/data/site.ts`
- Posts: Markdown in `src/content/posts`
- One stylesheet, `src/styles/global.css`; light or dark follows the reader's system
- No JavaScript, except on the glasswing pages and posts with diagrams, which use React components
- CI: lint, typecheck, build; image for the homelab built, scanned (Trivy), SBOM (Syft), signed (cosign)
- Earlier versions: the 3D orrery under the git tag `orrery`, the one before it in `legacy/`

```
npm ci
npm run dev        # http://localhost:4321
npm run lint && npm run typecheck && npm run build   # static site in out/
```

## Writing a post

Add `src/content/posts/<slug>.md` with front matter:

```yaml
---
title: "…"
date: 2027-01-15
series: "Security"     # shown above the title
group: "Security"      # Security and Incidents are listed first, the rest under "Building things"
summary: "One or two sentences."
---
```

To announce a post before it is written, leave the body empty and use `comingSoon: true` with an
`order` instead of a date. It gets a card on the writing page and a page that says "Coming soon".
When it is written, remove both lines and add the `date`.

`image` is an optional cover (1200x630, under `public/`). The security covers are drawn by
`node scripts/covers.mjs`.

Markdown extras in a post:

- LaTeX: `$inline$` and `$$` blocks, rendered at build time (KaTeX). Write a literal dollar sign as `\$`.
- Diagrams: a ```` ```mermaid ```` fence (flowcharts, timelines, sequence diagrams).
- Interactive figures: a ```` ```figure ```` fence naming a component from `src/components/viz/registry.ts`.
