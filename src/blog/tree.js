import { ARROW } from '../sections/arrow.js';
import { shortDate, yearOf } from './date.js';
import { escape } from './inline.js';

const link = p => `/blog/?post=${encodeURIComponent(p.slug)}`;

const entry = p => `
  <li class="leaf" data-tag="${p.tag}" data-year="${yearOf(p.date)}">
    <a class="leaf-row" href="${link(p)}">
      <time class="leaf-date tag" datetime="${p.date}">${shortDate(p.date)}</time>
      <b class="leaf-title">${escape(p.title)}</b>
      <span class="leaf-tag tag">${p.tag}</span>
      ${p.summary ? `<span class="leaf-sum">${escape(p.summary)}</span>` : ''}
      <span class="leaf-go">${ARROW}</span>
    </a>
  </li>`;

export const years = posts => [...new Set(posts.map(p => yearOf(p.date)))];

const branch = (year, posts) => `
  <li class="branch" data-year="${year}">
    <h2 class="branch-year"><span>${year}</span><span class="tag branch-count">${posts.length} ${posts.length === 1 ? 'post' : 'posts'}</span></h2>
    <ol class="leaves">${posts.map(entry).join('')}</ol>
  </li>`;

export const tree = posts => `
  <ol class="tree">
    ${years(posts).map(y => branch(y, posts.filter(p => yearOf(p.date) === y))).join('')}
  </ol>`;
