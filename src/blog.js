import './styles/blog/index.css';
import { initClock } from './ui/clock.js';
import { initCursor } from './ui/cursor.js';
import { initCursorRing } from './ui/cursor-ring.js';
import { initVersion } from './ui/version.js';
import { initBlog } from './blog/index.js';
import { endBoot } from './ui/boot.js';

const $ = selector => document.querySelector(selector);

initBlog($('#blog'));
initClock($('#clock'));
initCursor($('.cursor'));
initCursorRing($('.cursor'));
initVersion($('#version'));
endBoot();
