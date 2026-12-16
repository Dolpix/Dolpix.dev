import { list } from './list.js';

const job = j => `
  <article class="cv-item">
    <div class="cv-line"><b>${j.role}</b><span class="mono">${j.dates}</span></div>
    <p class="cv-sub">${j.org} · ${j.place}</p>
    ${j.points.length ? `<ul class="cv-points">${list(j.points)}</ul>` : ''}
  </article>`;

export const experience = jobs => jobs.map(job).join('');
