# Michael McCarthy Portfolio

The portfolio is a React, TypeScript, and Vite application using the shadcn/ui
Nova design system. Its source lives in `michael-mccarthy-portfolio/`.

## Local development

```bash
cd michael-mccarthy-portfolio
npm ci
npm run dev
```

Run `npm run build` and `npm run lint` from the application directory to
validate changes.

## GitHub Pages

The `Deploy portfolio` workflow builds the Vite app and deploys its `dist/`
artifact to GitHub Pages. In repository settings, set **Pages → Build and
deployment → Source** to **GitHub Actions**.

The previous static site files remain in the repository, but the workflow
publishes the React build instead.
