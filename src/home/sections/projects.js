import { ARROW } from '../../shared/arrow.js';
import { projects } from '../../../content/projects.js';
import { html, fill } from './dom.js';
import { spine } from './spine.js';
import { tile, ticker, tape } from './tile.js';
import { cipher, cipherLines } from './cipher.js';

const AREAS = ['a', 'b', 'c', 'd', 'e', 'f'];
const TONES = ['tint', 'ink', 'pour', 'ink', 'tint', 'ink'];

const keep = text => text;

const WIP = 'Element in development';

const wipCross = () => `<div class="wip-cross" aria-hidden="true">${ticker(WIP, 'auto')}${ticker(WIP, 'auto')}</div>`;

const shade = line => line
  .replace(/"[^"]*"/g, m => `<span class="c-str">${m}</span>`)
  .replace(/^\[.*\]$/, m => `<span class="c-attr">${m}</span>`)
  .replace(/\b(void|float|int|string|bool)\b/g, '<span class="c-key">$1</span>');

const code = text => `<div class="tile-code"><pre>${text.split('\n').map(shade).join('\n')}</pre></div>`;

const info = (p, say, lines) => p.tiles.map((t, i) => tile({
  area: AREAS[i],
  tone: TONES[i],
  label: t.label && say(t.label),
  title: t.title && say(t.title),
  body: t.redacted ? tape(say('Redacted'), lines('Data<br />pending')) : '',
  media: t.code ? code(t.code) : '',
  extra: `${t.frost ? ' frost' : ''}${t.code ? ' has-code' : ''}${t.art ? ` art-${t.art}` : ''}`,
  image: t.image,
  href: t.href,
  arrow: t.arrow,
}, i + 1));

const openCap = (p, say) => `<span class="tile-cap"><span class="tile-label tag">${say('Open')}</span><b class="tile-title">${say(p.link)}</b></span>`;

const linkIcon = p => (p.linkIcon ? `<img class="tile-icon" src="${p.linkIcon}" alt="" />` : '');

const linkClass = p => `${p.linkImage ? ' has-image' : ''}${p.linkArt ? ` art-${p.linkArt}` : ''}`;

const openTile = (p, say) => p.linkHref
  ? `<a class="tile tone-solid tile-link${linkClass(p)}" style="grid-area:f;--i:6${p.linkImage ? `;background-image:url('${p.linkImage}')` : ''}" href="${p.linkHref}" target="_blank" rel="noopener noreferrer">${linkIcon(p)}${openCap(p, say)}<span class="tile-go">${ARROW}</span></a>`
  : `<div class="tile tone-solid" style="grid-area:f;--i:6">${openCap(p, say)}</div>`;

const panel = (p, i) => {
  const say = p.classified ? cipher : keep;
  const lines = p.classified ? cipherLines : keep;
  return html`
  <article data-slug="${p.slug}" data-anchor="${p.anchor ?? p.slug}" class="panel theme-${p.theme} layout-${i % 3}${p.tiles.length === 4 && p.link ? ' trio' : ''}${p.tiles.length === 3 && p.link ? ' quad' : ''}${p.classified ? ' classified' : ''}${p.open ? ' open' : ''}">
    ${spine({ title: p.spine ?? p.title, foot: p.status }, !!p.open)}
    <div class="mosaic">
      <div class="tile tone-pour hero-tile${p.classified ? ' frost' : ''}${p.image ? ' has-image' : ''}" style="grid-area:hero;--i:0${p.image ? `;background-image:url('${p.image}')` : ''}">
        ${p.video ? `<video class="tile-video" src="${p.video}" poster="${p.image ?? ''}" data-start="${p.videoStart ?? 0}" data-end="${p.videoEnd ?? ''}" muted loop playsinline preload="none" aria-hidden="true"></video>` : ''}
        <div class="hero-cap">
          <h3>${lines(p.display)}</h3>
          <ul class="tag">${p.bullets.map(b => `<li>${say(b)}</li>`)}</ul>
        </div>
      </div>
      ${ticker(say(p.title))}
      ${info(p, say, lines)}
      ${p.link ? openTile(p, say) : ''}
      ${p.classified ? wipCross() : ''}
    </div>
  </article>`;
};

export const renderProjects = () => fill('#project-deck', projects.map(panel));
