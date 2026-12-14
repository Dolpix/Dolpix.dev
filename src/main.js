import './styles/index.css';
import { initPourBanner } from './ui/pour-banner.js';
import { initHud } from './ui/hud.js';
import { initPaletteKeys } from './ui/palette-keys.js';
import { initHeroMenu } from './ui/hero-menu.js';
import { initHeaderNav } from './ui/header-nav.js';
import { initClock } from './ui/clock.js';
import { initCursor } from './ui/cursor.js';
import { lockStageHeight } from './ui/stage-lock.js';
import { initMotionButton } from './ui/motion-button.js';
import { initVersion } from './ui/version.js';
import { initGreeting } from './ui/greeting.js';
import { startAtTop } from './ui/scroll-top.js';

const $ = selector => document.querySelector(selector);

startAtTop();
lockStageHeight($('.stage'));
const pour = initPourBanner($('#pour'));
const hud = initHud($('.stage'), pour);
initPaletteKeys(pour, hud.showPalette);
initHeroMenu($('.menu-nav'), $('.hero'));
initHeaderNav($('.nav'));
initClock($('#clock'));
initCursor($('.cursor'));
initMotionButton($('.motion'));
initVersion($('#version'));
initGreeting($('#greeting'));
