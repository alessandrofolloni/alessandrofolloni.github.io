# alessandrofolloni.github.io

My personal portfolio, built with [Astro](https://astro.build) and published on GitHub Pages at <https://alessandrofolloni.github.io>.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Editing content

- Project texts, numbers and links: `src/data/projects.ts`
- Project images: `src/assets/projects/<project>/`, laid out per project in `src/components/ProjectVisual.astro`
- Hero, About and Contact: `src/pages/index.astro`
- Colours and fonts: `src/styles/global.css`

Every push to `main` triggers a new build and publish through `.github/workflows/deploy.yml`.
