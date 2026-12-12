# 0xhonour.dev

Personal website and technical blog for Honour / 0xHonour.

The site is a static Astro application. It has no database, backend, CMS, comments system, or client-side application framework.

## Commands

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
```

- `npm run dev` starts the local development server.
- `npm run check` runs Astro/TypeScript diagnostics.
- `npm run build` emits the production site to `dist/`.
- `npm run preview` serves the production build locally.

## Content structure

- `src/pages/index.astro` — home/positioning page
- `src/pages/work.astro` — audit experience, contest highlights, and case studies
- `src/pages/projects/solrepr.astro` — SolRepr project page
- `src/pages/blog/*.md` — Markdown blog posts
- `src/pages/cv.astro` — CV download page
- `src/data/profile.ts` — shared links, metrics, case studies, and project facts
- `src/styles/global.css` — visual system
- `public/Honour-CV.pdf` — public CV copy; replace it when the CV changes

## Adding a blog post

Create a Markdown file in `src/pages/blog/` with frontmatter like:

```md
---
layout: ../../layouts/MarkdownPostLayout.astro
title: Post title
description: Short post description.
pubDate: 2026-12-10
tags:
  - Solidity
  - Security
---

Post content here.
```

Posts are automatically included in the blog index, RSS feed, and sitemap. Set `draft: true` in frontmatter to exclude a post.

## Cloudflare Pages deployment

Recommended settings:

- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `22` (also pinned in `.nvmrc`)

After connecting the repository, add `0xhonour.dev` as the custom domain and follow Cloudflare's DNS instructions.

## Dependency note

Astro is pinned exactly in `package.json`. `css-what` is intentionally overridden to `8.1.0` because older versions in Astro's transitive SVG optimization chain have moderate-severity advisories. Run `npm audit` after dependency changes; the current lockfile reports zero vulnerabilities.
