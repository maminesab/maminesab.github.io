# Portfolio

Static website in English and French, built with Next.js, TypeScript and Tailwind CSS, made for GitHub Pages.

## Commands

Requires Node.js 24.

| Command | Purpose |
|---|---|
| `npm ci` | Install the locked dependencies |
| `npm run dev` | Development server |
| `npm run lint` / `npm run typecheck` / `npm test` | Linting, types, unit tests |
| `npm run build` | Export to `out/`, add the CSP, check the result |
| `npm run preview` | Serve `out/` locally the way GitHub Pages does |
| `npm run test:e2e` | Browser tests of `out/`; run `npm run build` first |
| `npm run check:release` | List what still blocks a release |

Before the first browser test: `npx playwright install --only-shell chromium`.

## Where things are

| Path | Content |
|---|---|
| `content/` | All text and personal data in both languages, typed. The only place to edit content |
| `content/site.ts` | Site identity, professional title and release switch |
| `content/case-studies/`, `content/blog/` | Long texts in MDX, one file for each language. See [writing](docs/WRITING.md) |
| `src/lib/content/` | Schemas and checks; invalid content stops the build |
| `src/views/` | One file for each page; both languages use it |
| `src/components/` | Reusable components. They receive content as props |
| `src/app/globals.css` | Design tokens: colours, type sizes |
| `src/lib/routes.ts`, `src/views/index.tsx` | List of pages; add a new page in both |
| `scripts/` | CSP, export checks, preview server |
| `docs/` | [Deployment](docs/DEPLOYMENT.md), [security](docs/SECURITY.md), [writing](docs/WRITING.md), [feedback and analytics](docs/FEEDBACK_AND_ANALYTICS.md) |
