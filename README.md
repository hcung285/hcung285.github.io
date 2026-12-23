# Personal blog

A static blog built with [Astro](https://astro.build) and published on GitHub Pages.

## Write a post

Add a Markdown file to `src/content/posts/`. The file name becomes the address: `my-post.md` is served at `/posts/my-post/`.

```markdown
---
title: My post
description: One sentence shown in the post list and search results.
date: 2026-12-31
tags: [notes]     # optional: lowercase letters, numbers, hyphens
lang: vi          # optional: en (default) or vi
draft: true       # optional: visible in `npm run dev` only
---

Your text here.
```

Put images beside the post and link to them relatively: `![Alt text](./photo.jpg)`.
Link to another post with `[title](../other-post/)`.

## Write a study note

Notes are grouped into series. Add a numbered file to a folder in `src/content/notes/`:

```markdown
---
title: Phân cực ánh sáng
description: One sentence about the note.
series: Vật lý đại cương 2     # same text for every note in the series
order: 7                       # position in the series
date: 2026-12-31
draft: true                    # remove this line to publish
---
```

Posts and notes both support formulas: `$E = mc^2$` in a line, or `$$` on its own line above and below for a display formula. Use `\mu`, not `\micro`.

## Make it yours

- Name, tagline and description: `src/site.config.ts`
- About page: `src/pages/about.md`
- Colours and type: `src/styles/global.css`

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check and build into dist/
```

## Publish

1. Create a **public** GitHub repository and push this folder to its `main` branch.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Every later push to `main` publishes the site. If the first run started before step 2, re-run it from the **Actions** tab.

The site address is `https://<user>.github.io/<repo>/`. Name the repository `<user>.github.io` to serve it from the root instead. The workflow works out the address by itself.
