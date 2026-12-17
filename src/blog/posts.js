import { readPost } from './frontmatter.js';

const files = import.meta.glob('../../content/posts/*.md', { query: '?raw', import: 'default', eager: true });

const slugOf = path => path.split('/').pop().replace(/\.md$/, '');

export const posts = Object.entries(files)
  .map(([path, raw]) => ({ slug: slugOf(path), ...readPost(raw) }))
  .filter(p => !p.draft || import.meta.env.DEV)
  .sort((a, b) => b.date.localeCompare(a.date));
