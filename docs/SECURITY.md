# Security of the site

## Content Security Policy

GitHub Pages cannot send custom response headers, so each page carries its policy in a `<meta>` tag.

1. `next build` writes pages with inline scripts that Next.js needs to start.
2. `scripts/apply-csp.ts` hashes these scripts and adds a policy as the first element of `<head>`.
3. `scripts/check-export.ts` fails the build when a policy is missing or does not match its page.
4. Browser tests confirm that the pages work and that an injected inline script is blocked.

| Directive | Reason |
|---|---|
| `default-src 'none'` | Anything not listed is blocked |
| `script-src 'self'` and hashes | Own files and the exact inline scripts of the page. No `unsafe-inline`, no `unsafe-eval` |
| `style-src 'self' 'unsafe-inline'` | Needed for the style attributes of pre-rendered animations. A deliberate trade-off |
| `img-src`, `font-src`, `connect-src`, `manifest-src` | Own files only, plus `data:` images |
| `script-src` and `connect-src` for Cloudflare | One script address and one reporting address, for [visit statistics](FEEDBACK_AND_ANALYTICS.md) |
| `frame-src https://tally.so/embed/` | The feedback form. It loads only after a click and is sandboxed |
| `base-uri 'none'`, `form-action 'none'` | The site has no `<base>` tag and no forms of its own |

Cloudflare does not publish fixed versions of its analytics script, so it has no integrity hash. This is a
deliberate trade-off: the site trusts Cloudflare to serve that file. The impact is limited, because the site has no
login and holds no visitor data.

The development server (`npm run dev`) has no policy. Always check changes with `npm run build` and
`npm run test:e2e`.

## What GitHub Pages does not allow

| Header | Situation |
|---|---|
| `Content-Security-Policy` | Only as `<meta>`: no `frame-ancestors`, `sandbox` or reporting |
| `X-Frame-Options` | Not possible, so other sites can embed the pages in a frame. The impact is low: no login or user data |
| `Strict-Transport-Security` | Cannot be set by us. "Enforce HTTPS" redirects, but the first request may use HTTP |
| `X-Content-Type-Options` | Not possible. The site only serves its own files |
| `Referrer-Policy` | Replaced by `<meta name="referrer">` |
| `Permissions-Policy`, `Cross-Origin-*` | Not possible |

Header scanners will therefore report missing headers. Only another host or a proxy in front can change
that.

## Private terms

Put words that must never be published in `.private-terms`, one per line. Git ignores the file, and
`npm run build` fails when the export contains one of them. The check does not run on GitHub, because the
list must not be uploaded. It does not check source files or git history.
