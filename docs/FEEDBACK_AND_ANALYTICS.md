# Feedback and analytics

Both services are used on their free plans. Neither needs a payment card or a private key in this project.

## Settings

| Value | Where | Secret? |
|---|---|---|
| Ids of the two Tally forms | `feedbackForm` in `content/site.ts` | No, they are in the address of the forms |
| Cloudflare site token | GitHub: **Settings → Secrets and variables → Actions → Variables**, `CLOUDFLARE_ANALYTICS_TOKEN` | No, visitors can see it in the page. It only allows sending page views |

`npm run check:release` fails until all of them are set. A local build without the variable has no analytics, so your
own work is not counted.

Never add a Cloudflare API token or a Tally API key. The site needs neither.

## Read the statistics

1. Open the [Cloudflare dashboard](https://dash.cloudflare.com/) and go to **Web Analytics → maminesab.github.io**.
2. Useful parts: page views, visits, **Path** (popular pages), **Referer** (sources), **Country**, **Browser**,
   **Device type**, page load time and Core Web Vitals.
3. French pages start with `/fr/`. Filter by path to compare the languages.

Limits:

- There are no unique visitors. A *visit* is a page view that comes from another site or a direct link.
- Data goes back six months. Numbers older than seven days are based on a sample.
- Visitors who block the script are not counted.

## Read the feedback

1. Open [Tally](https://tally.so/), choose a form and open **Submissions**.
2. Turn on email notifications in the settings of each form to hear about new answers.
3. Delete a submission there when somebody asks for it. The privacy text on the site offers this.

You can change questions in Tally without a new release. When you do, change both forms, and check that the number of
questions in `content/ui.ts` and the text in `content/privacy.ts` are still right.

## How it works

- `src/lib/third-party.ts` lists the only outside addresses. The Content Security Policy is built from it.
- The form loads only after a click. Before that, neither Tally nor Google reCAPTCHA is contacted.
- The form is a plain frame. No script of Tally runs in the site. When Tally reports a submission, the site shows its
  own confirmation and ignores the answers in the message.

## Check after a release

- [ ] Visit the live site without an ad blocker. The visit appears in Cloudflare after some minutes
- [ ] Send one test answer in each language, see the confirmation, and find both in Tally
- [ ] Delete the test answers

## Turn it off

To stop analytics, delete the script in `src/components/layout/analytics.tsx` and the token check in
`scripts/lib/release.ts`, then correct `privacy` in `content/ui.ts` and `content/privacy.ts`.
