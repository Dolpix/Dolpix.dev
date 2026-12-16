import './styles/cv/index.css';
import { initClock } from './ui/clock.js';
import { initCursor } from './ui/cursor.js';
import { initCursorRing } from './ui/cursor-ring.js';
import { initVersion } from './ui/version.js';
import { initCv } from './cv/index.js';
import { endBoot } from './ui/boot.js';

const $ = selector => document.querySelector(selector);

initCv($('#cv'));
initClock($('#clock'));
initCursor($('.cursor'));
initCursorRing($('.cursor'));
initVersion($('#version'));
endBoot();
