import '../styles/blog/index.css';
import { initClock } from '../shared/clock.js';
import { initCursor } from '../shared/cursor.js';
import { initCursorRing } from '../shared/cursor-ring.js';
import { initVersion } from '../shared/version.js';
import { initBlog } from '../blog/index.js';
import { endBoot } from '../shared/boot.js';

const $ = selector => document.querySelector(selector);

initBlog($('#blog'));
initClock($('#clock'));
initCursor($('.cursor'));
initCursorRing($('.cursor'));
initVersion($('#version'));
endBoot();
