# Michael McCarthy Portfolio

A React, TypeScript, and Vite portfolio site built with the installed shadcn/ui
Nova design system.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run lint
```

The home page presents selected work, about information, and contact links.
Each project has a case study at `/work/<project-slug>`. Project copy and
metadata live in `src/data/projects.ts`; original project images are in
`public/portfolio/images`.

The repository-root GitHub Actions workflow builds this app and deploys its
`dist/` output to GitHub Pages. Set the repository's Pages source to
**GitHub Actions** to enable deployment.

The production build copies `index.html` to `404.html` so direct requests to
case-study routes work with GitHub Pages' static hosting.
