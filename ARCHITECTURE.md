# Architecture

A static website, exported by Next.js and served by GitHub Pages. There is no server code, database, analytics
or third-party script.

## Structure

| Path | Role |
|---|---|
| `content/` | All text and personal data: typed TypeScript files and MDX. No components |
| `src/lib/content/` | Zod schemas and loaders. Invalid content stops the build |
| `src/components/` | Reusable components. They receive content as props |
| `src/app/` | Routes: load content, set metadata, compose components |
| `scripts/` | Steps after the build: CSP, export checks, release check, preview server |
| `tests/` | Unit tests (Vitest) and browser tests of the exported files (Playwright, axe) |

Dependencies go one way: routes use components, and components use the library. An ESLint rule stops components
from importing content, and a test finds personal data that is hardcoded in `src/`.

## Decisions

| Topic | Decision | Reason |
|---|---|---|
| Framework | Next.js App Router with `output: "export"` | Static files are enough for this content |
| TypeScript | 6.0 | `typescript-eslint` does not support 7 yet |
| Styling | Tailwind CSS 4 with tokens in `globals.css` | One place for colours, type and spacing |
| Animation | CSS, and Framer Motion for the mobile menu only | Framer Motion loads on demand, so the first load stays small |
| Long texts | MDX with frontmatter checked by Zod | Case studies and articles stay separate from components |
| Security policy | CSP in a `<meta>` tag, hashed after the build | GitHub Pages cannot send headers. See [security](docs/SECURITY.md) |
| Evidence | Each project needs a status and a proof field | A lab cannot look like a finished product |

## Static export

| Constraint | Solution |
|---|---|
| Dynamic routes need `generateStaticParams` | The addresses come from the content, with `dynamicParams = false` |
| An article route without articles stops the export | List and articles share the route `blog/[[...slug]]` |
| MDX plugins must be named as strings for Turbopack | Only plugins that allow this are used |
| On Windows, Next.js writes page data files into folders, so links cannot load them | `scripts/flatten-segments.ts` corrects the names |
| Images are not optimized | They are prepared as WebP files with fixed sizes |

## Quality limits

- First-load JavaScript below 155 KB, checked in the browser tests
- No axe violations at 320 and 1280 pixels
- All content readable without JavaScript, and no movement with `prefers-reduced-motion`

## Delivery

Pull requests and pushes run linting, types, tests and the build. Publishing is a separate manual start, and
uses the same files that the browser tests checked. See [deployment](docs/DEPLOYMENT.md).

This site was designed and developed with assistance from AI coding tools.
