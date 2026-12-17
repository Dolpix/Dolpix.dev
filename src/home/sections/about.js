import { steam } from '../../../content/steam.js';
import { posts } from '../../blog/posts.js';
import { about } from '../../../content/about.js';
import { html, fill } from './dom.js';
import { spine } from './spine.js';
import { ticker } from './tile.js';
import { ARROW } from '../../shared/arrow.js';

const icon = g => (g.icon
  ? `<img class="steam-icon" src="/steam/${g.icon}" alt="" width="20" height="20" />`
  : '<i class="steam-icon blank"></i>');

const bar = g => html`
  <li>${icon(g)}<span class="tag">${g.name}</span><span class="tag">${Math.round(g.hours).toLocaleString('en-GB')} hours</span></li>`;

const YAP = ['shaders', 'netcode', 'game loop', 'ECS', 'voxels', 'pathfinding', 'state machines', 'rollback', 'level design', 'playtesting', 'game feel', 'hitboxes', 'frame budget', 'draw calls', 'physics', 'post mortem', 'procedural generation', 'input buffering', 'LODs', 'save systems', 'multiplayer', 'tooling', 'profiling', 'game jams', 'particles', 'animation blending', 'camera shake', 'coyote time', 'AI behaviour trees', 'lighting', 'bevy', 'unity', 'rust', 'C#', 'replication', 'lag compensation', 'UI polish', 'balancing', 'prototyping', 'devlog'].join(' · ').concat(' · ').repeat(6);

const post = p => `<li class="tag"><span>${p.tag}</span>${p.title}</li>`;

export const renderAbout = () => fill('#about', html`
  ${spine({ title: 'Kieran', foot: 'About' })}
  <div class="mosaic m-about">
    <div class="tile tone-pour hero-tile" style="grid-area:bio;--i:0">
      ${about.portrait ? `<img class="about-portrait" src="${about.portrait}" alt="" />` : ''}
      <div class="hero-cap">
        <h3>I make<br />games</h3>
        <p class="tag">I'll write something good here at some point. But its placeholder text right now.</p>
      </div>
    </div>
    ${ticker(['Game programmer', 'Game designer'])}
    <div class="tile tone-ink" style="grid-area:steam;--i:1">
      <span class="tile-cap">
        <b class="tile-title">${steam.title}</b>
      </span>
      <ol class="steam-list">${steam.games.map(bar)}</ol>
    </div>
    <a id="writing" class="tile tone-ink blog tile-link" style="grid-area:write;--i:2" href="/blog/">
      <p class="blog-yap" aria-hidden="true">${YAP}</p>
      <span class="tile-cap">
        <span class="blog-label">Devlogs + breakdowns</span>
        <b class="tile-title">Blog</b>
        ${posts.length ? `<ol class="post-list">${posts.map(post).join("")}</ol>` : ""}
      </span>
      <span class="tile-go">${ARROW}</span>
    </a>
    <div class="tile tone-solid reach" style="grid-area:contact;--i:3">
      <span class="say">Say hi</span>
      <span class="reach-links tag">
        <a href="mailto:kieranavelez@gmail.com">Email ${ARROW}</a>
        <a href="https://linkedin.com/in/dolpix" target="_blank" rel="noopener noreferrer">LinkedIn ${ARROW}</a>
        <a href="https://github.com/Dolpix" target="_blank" rel="noopener noreferrer">GitHub ${ARROW}</a>
      </span>
    </div>
  </div>`);
