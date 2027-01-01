# Writing in two languages

English and French have the same pages, structure and depth. Tests compare both versions.

## Short texts

They are in the TypeScript files of `content/`. Each text is an object with both languages. A name that is the
same in both can be a plain string:

```ts
title: { en: "Experience", fr: "Expérience" },
issuer: "Cisco",
```

A missing language stops the build. French uses the curved apostrophe (’) and a non-breaking space before
`:`, `;`, `?` and `!`. A test reports mistakes.

## Blog article

1. Write a draft in `drafts/`. Git ignores this folder.
2. When it is ready, create `content/blog/<slug>.en.mdx` and `content/blog/<slug>.fr.mdx`. The slug becomes the
   address, such as `/blog/my-topic/` and `/fr/blog/my-topic/`.
3. Start both files with these fields:

```yaml
---
title: Title of the article
description: One or two sentences, at most 200 characters.
date: 2027-01-31
tags: [Cloud, Python]
aiAssisted: false
---
```

4. End with a section `## Sources`. Tests require it.
5. Run `npm run dev` to read the article, then `npm run build` and the tests.

The article then appears in the blog, on the home page (the two newest), in the sitemap and in the RSS feed.
`aiAssisted: true` adds a sentence that says so.

## Case study

Long texts are MDX files: Markdown that can also use `<Flow>` for a diagram. Start headings at level 2 (`##`).
They fill the table of contents.

1. Create `content/case-studies/<slug>.en.mdx` and `<slug>.fr.mdx`, each with a `description` in the frontmatter.
   Use the slug of the project.
2. Set `caseStudy: true` for the project in `content/projects.ts`.

Tests require the sections "My contribution" and "Limits" ("Ma contribution", "Limites"), and the same number of
headings, lists, tables, diagrams and links in both files.

## Rules for the content

- Write only what a source confirms. State the limits.
- Describe work for an employer in general terms. Do not connect it to named products.
- **All files of a public repository are readable**, also unused ones. Keep drafts in `drafts/`, which git ignores.
