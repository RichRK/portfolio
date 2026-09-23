## After Making Changes

Always run the format script before finishing to avoid lint failures on merge:

```sh
bun run format
```

## Overview

A small static Astro site: a list of writing, a page per post and an About page. Code blocks in posts are highlighted by Expressive Code. There is no search, comments, categories or MDX.

## New Posts

```sh
bun run post:new my-first-post
```

The argument is the file slug, not the final title. The file is created in `src/content/writing/` with `title`, `description` and `date` frontmatter. Add `draft: true` to hide a post from the build.

## Routes

```text
/                 Intro and list of writing
/writing/[slug]   A post
/about            About page (src/pages/about.md)
```

## Project Structure

```text
public/                 Favicons
scripts/new-post.ts     Creates a new post
src/
  content/writing/      Posts (Markdown)
  content.config.ts     Post frontmatter schema
  layouts/Base.astro    Header, footer and page shell
  lib/posts.ts          Post list, shapes and reading time
  pages/                Routes
  site.ts               Site name, description and profile links
  styles/global.css     All styles, colours and fonts
astro.config.mjs        Astro and Expressive Code settings
```
