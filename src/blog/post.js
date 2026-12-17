import { CHEVRONS } from './chevrons.js';
import { markdown } from './markdown.js';
import { longDate, readTime } from './date.js';
import { escape } from './inline.js';
import { tone } from './tags.js';

export const postView = (posts, slug) => {
  const i = posts.findIndex(p => p.slug === slug);
  const p = posts[i];
  if (!p) return null;
  return `
    <article class="post ${tone(p.tag)}">
      <a class="back" href="/blog/" data-back aria-label="Back to all posts">${CHEVRONS}</a>
      <header class="post-head">
        <span class="post-tag tag">${p.tag}<span>${longDate(p.date)}</span><span>${readTime(p.body)}</span></span>
        <h1 class="post-title">${escape(p.title)}</h1>
        ${p.summary ? `<p class="post-sum">${escape(p.summary)}</p>` : ''}
      </header>
      ${p.cover ? `<div class="post-cover"><img src="${p.cover}" alt="" /></div>` : ''}
      <div class="post-body">
        <nav class="toc" aria-label="On this page"></nav>
        <div class="prose">${markdown(p.body)}</div>
      </div>
    </article>`;
};
