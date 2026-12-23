---
title: Hello, world
description: Why this blog is a folder of text files, and how a post gets from my editor to the web.
date: 2026-12-23
tags: [meta]
---

This is the first post on my new blog. I wanted somewhere to write that costs nothing to run and needs no server to look after, so the whole site is a folder of Markdown files.

## How it works

Each post is one file. When I push a change to GitHub, a workflow builds the site with [Astro](https://astro.build) and publishes it to GitHub Pages.

```bash
git add src/content/posts/my-new-post.md
git commit -m "Add a new post"
git push
```

There is no database and no admin page to keep patched. If I ever want to move, I can take the files with me.
