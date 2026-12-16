import { jams, featuredJams } from '../content/jams.js';
import { experience, supabase } from '../content/experience.js';
import { html, fill } from './dom.js';
import { spine } from './spine.js';
import { tile, ticker, tape } from './tile.js';
import { ARROW } from './arrow.js';

const TONES = ['tint', 'pour', 'ink'];

const jam = (j, i) => tile({
  area: `j${i + featuredJams.length}`,
  tone: TONES[i % TONES.length],
  label: j.label,
  body: tape(),
}, i + featuredJams.length);

const feature = (j, i) => html`
  <a class="tile tone-pour jam-feature" style="grid-area:${j.area};--i:${i};background-image:url('${j.image}')" href="${j.href}" target="_blank" rel="noopener noreferrer">
    <span class="tile-cap">
      <span class="tile-label tag">${[j.event, j.days && `${j.days} days`, j.role].filter(Boolean).join(' × ')}</span>
      <b class="tile-title">${j.name}</b>
      <span class="jam-meta tag">${j.work}<span class="jam-go">itch.io ${ARROW}</span></span>
    </span>
  </a>`;

const point = p => (typeof p === 'string'
  ? `<li>${p}</li>`
  : `<li><a href="${p.href}" target="_blank" rel="noopener noreferrer">${p.text} ${ARROW}</a></li>`);

const sb = () => html`
  <a class="tile tone-ink supabase" style="grid-area:jx;--i:3" href="${supabase.href}" target="_blank" rel="noopener noreferrer">
    <img class="supabase-logo" src="${supabase.logo}" alt="" />
    <span class="tile-cap">
      <span class="tile-label tag">${supabase.label}</span>
      <b class="tile-title">${supabase.title}</b>
      <span class="jam-meta tag">${supabase.text}<span class="jam-go">GitHub ${ARROW}</span></span>
    </span>
  </a>`;

const meta = e => [e.org, e.type, e.dates, e.place].filter(Boolean).map(m => `<span>${m}</span>`).join('');

const work = () => html`
  <div id="experience" class="tile tone-ink work" style="grid-area:exp;--i:4">
    <div class="work-body">
      <span class="tile-label tag">Experience</span>
      <b class="tile-title">${experience.role}</b>
      <p class="work-meta">${meta(experience)}</p>
      <ul class="work-points">${experience.points.map(point)}</ul>
    </div>
    <div class="work-brand"><img src="${experience.logo}" alt="${experience.org}" /></div>
  </div>`;

export const renderJams = () => fill('#jams', html`
  ${spine({ title: 'Jams + Work', foot: 'Log' })}
  <div class="mosaic m-jams">
    ${featuredJams.map(feature)}
    ${jams.map(jam)}
    ${ticker(['Experience', 'Role', 'Role', 'Role'])}
    ${sb()}
    ${work()}
    <div class="tile tone-solid" style="grid-area:cv;--i:6"><span class="tile-cap"><span class="tile-label tag">PDF</span><b class="tile-title">CV</b></span></div>
  </div>`);
