import { getCollection } from 'astro:content';

// Each post gets one shape, cycling through the three in list order.
const shapes = ['circle', 'triangle', 'square'];

export const shapeFor = (index: number) => shapes[index % shapes.length];

export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingMinutes(body = '') {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
