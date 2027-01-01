# Deployment to GitHub Pages

Address: <https://maminesab.github.io>. The workflow is `.github/workflows/pages.yml`.

Pull requests and pushes to `main` run all checks but **publish nothing**. Publishing is always started
by hand.

## Before the first release

- [ ] `professionalTitle` in `content/site.ts` is checked, and `professionalTitleConfirmed` is `true`
- [ ] The final pages are ready and their content is approved
- [ ] `git status` and `git ls-files` show only files meant for the public
- [ ] `releaseApproved` is set to `true`. This also allows search engines to index the site
- [ ] `npm run check:release` reports "Ready for release."

## One-time setup

1. Create a **public** repository named exactly `maminesab.github.io`, without any files.
2. Start it with a new git history. Do not push the history of an earlier project.
3. Push `main`.
4. Under **Settings → Pages → Source**, choose **GitHub Actions**.
5. Under **Settings → Environments → github-pages**, add yourself as required reviewer and allow only
   the `main` branch.
6. Under **Settings → Advanced Security**, turn on secret scanning and push protection.

## Publish

1. Open **Actions → pages → Run workflow** and choose `main`.
2. Tick **Publish to GitHub Pages after all checks** and start it.
3. Approve the `github-pages` environment when GitHub asks.

The workflow stops if the release check, linting, types, tests or export check fail. It publishes the
same files that the browser tests used.

## After publishing

- [ ] The home page and an unknown address (404 page) work
- [ ] The browser console shows no CSP errors
- [ ] `/sitemap.xml` and `/robots.txt` show the right address
- [ ] **Settings → Pages** shows "Enforce HTTPS" as active

## Undo a release

Revert the faulty commit on `main` and publish again. To take the site offline, use **Settings → Pages →
Unpublish site**.
