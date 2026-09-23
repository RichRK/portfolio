// Usage: bun run post:new my-post-slug
import { existsSync, writeFileSync } from 'node:fs';

const slug = process.argv[2]
  ?.trim()
  .toLowerCase()
  .replace(/\.md$/, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('Please provide a slug, for example: bun run post:new my-first-post');
  process.exit(1);
}

const path = `src/content/writing/${slug}.md`;

if (existsSync(path)) {
  console.error(`File already exists: ${path}`);
  process.exit(1);
}

const title = slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const date = new Date().toISOString().slice(0, 10);

writeFileSync(
  path,
  `---
title: '${title.replace(/'/g, "''")}'
description: ''
date: '${date}'
---

Start writing here.
`,
);

console.log(`Created ${path}`);
