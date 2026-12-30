# takodana.dev

My site: a 3D orrery of my projects on the home page, case studies and build logs. The previous site is kept in `legacy/`.
Public at https://takodana.dev, published to GitHub Pages by `.github/workflows/pages.yml` on every
push to main. The live demos it links to run in my homelab
([homelab-dev](https://github.com/tmukh/homelab-dev)).

- Next.js 16 static export (`output: "export"`): plain files, also packaged as an unprivileged nginx image
- Home page: three.js orrery (`src/components/Orrery.tsx`); everything it shows comes from `src/data/site.ts`
- Posts and essays: Markdown in `src/content/{posts,essays}`, rendered at build time (shiki highlighting)
- CI: lint, typecheck, build; image built, scanned (Trivy), SBOM (Syft), signed (cosign), pushed to ghcr.io

```
npm ci
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build   # static site in out/
```

## Writing a post

Add `src/content/posts/<slug>.md` (or `essays/`) with front matter:

```yaml
---
title: "…"
date: 2026-10-12
series: "Night Sky · M3"     # shown above the title
group: "Night Sky Digest"    # filter: Night Sky Digest | glasswing | Homelab | Security | Incidents | Essays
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
