import { ARROW } from '../sections/arrow.js';
import { tagsOf } from './tags.js';
import { longDate } from './date.js';
import { escape } from './inline.js';
import { tree, years } from './tree.js';

const link = p => `/blog/?post=${encodeURIComponent(p.slug)}`;

const cover = p => (p.cover ? `<img src="${p.cover}" alt="" loading="lazy" />` : '');

const lead = p => `
  <a class="lead tone-blue" href="${link(p)}">
    <span class="lead-media">${cover(p)}</span>
    <span class="lead-cap">
      <span class="post-tag tag">${p.tag}<span>${longDate(p.date)}</span></span>
      <b class="lead-title">${escape(p.title)}</b>
      ${p.summary ? `<span class="lead-sum">${escape(p.summary)}</span>` : ''}
      <span class="lead-go">Read ${ARROW}</span>
    </span>
  </a>`;

const group = (name, label, values) => `
  <div class="filter-group" data-group="${name}">
    <span class="tag filter-label">${label}</span>
    ${['All', ...values].map((v, i) => `<button type="button" data-filter="${v}" aria-pressed="${i === 0}">${v}</button>`).join('')}
  </div>`;

const filters = posts => `
  <nav class="filters" aria-label="Filter posts">
    ${group('tag', 'Type', tagsOf(posts))}
    ${group('year', 'Year', years(posts))}
  </nav>`;

const empty = () => `
  <div class="empty">
    <b>First post incoming.</b>
    <span>Devlogs and breakdowns land here soon.</span>
  </div>`;

export const postList = posts => {
  if (!posts.length) return empty();
  const featured = posts.find(p => p.featured);
  return `${featured ? lead(featured) : ''}${filters(posts)}${tree(posts)}`;
};
