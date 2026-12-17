import { art } from '../../../content/art.js';
import { html, fill } from './dom.js';
import { spine } from './spine.js';
import { tile } from './tile.js';

const TONES = ['pour', 'tint', 'ink', 'tint', 'pour'];

const piece = (a, i) => tile({
  area: a.area,
  tone: TONES[i],
  label: a.title,
  title: a.type,
}, i);

export const renderArt = () => fill('#art', html`
  ${spine({ title: 'Art', foot: 'Gallery' })}
  <div class="mosaic m-art">
    ${art.map(piece)}
    <div class="tile tone-solid" style="grid-area:more;--i:5"><span class="tile-cap"><span class="tile-label tag">Everything</span><b class="tile-title">Full gallery</b></span></div>
  </div>`);
