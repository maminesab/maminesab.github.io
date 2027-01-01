# Writing articles and case studies

Long texts are MDX files: Markdown that can also use the components from `src/mdx-components.tsx`, such as
`<Flow>` for a diagram. Start headings at level 2 (`##`). They fill the "On this page" list.

## Article

Create `content/blog/<slug>.mdx`. The file name becomes the address. All fields are required, and a mistake
stops the build.

```yaml
---
title: Title of the article
description: One sentence, at most 200 characters.
date: null # the publication day, such as 2027-03-01
draft: true
tags: [Python]
---
```

| Where | Drafts |
|---|---|
| `npm run dev` | Visible, with a label |
| Normal build | Left out of pages, feed and sitemap. The export check fails if one appears |
| Build with `SHOW_DRAFTS=1` | Visible, to test the article layout. The release check refuses it |

**The source files of drafts are readable in a public repository.** Keep confidential texts outside of it.

To publish, check every statement, set `date`, and set `draft: false`. With the first article, the blog appears
in the navigation and the sitemap.

To test the article layout in PowerShell, then return to the normal build:

```powershell
$env:SHOW_DRAFTS = "1"; npm run build; npx playwright test drafts; Remove-Item Env:SHOW_DRAFTS; npm run build
```

## Case study

1. Create `content/case-studies/<slug>.mdx` with a `description`. Use the slug of the project.
2. Set `caseStudy: true` for the project in `content/projects.ts`.

A test requires a "Limits" section. Write only what the public source can confirm, and nothing about internal
work of an employer.
