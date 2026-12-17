import './styles/index.css';
import { initPourBanner } from './ui/pour-banner.js';
import { initHud } from './ui/hud.js';
import { initPaletteKeys } from './ui/palette-keys.js';
import { initHeroMenu } from './ui/hero-menu.js';
import { initHeaderNav } from './ui/header-nav.js';
import { initClock } from './ui/clock.js';
import { initCursor } from './ui/cursor.js';
import { initCursorRing } from './ui/cursor-ring.js';
import { lockStageHeight } from './ui/stage-lock.js';
import { initMotionButton } from './ui/motion-button.js';
import { initVersion } from './ui/version.js';
import { initGreeting } from './ui/greeting.js';
import { loadFloaters, initFloaters } from './ui/floaters.js';
import { startAtTop } from './ui/scroll-top.js';
import { entryWanted, initEntry } from './ui/entry.js';
import { renderSections } from './sections/index.js';
import { initUnknownPanel } from './ui/unknown-panel.js';
import { initAccordion } from './ui/accordion.js';
import { initTileVideos } from './ui/tile-video.js';
import { initSpinePour } from './ui/spine-pour.js';
import { initPixelScroll } from './ui/pixel-scroll.js';
import { initPixelTabs } from './ui/pixel-tabs.js';
import { initStill } from './ui/still.js';
import { entryOver } from './ui/warm-up.js';
import { endBoot } from './ui/boot.js';
import { prefetchAssets } from './ui/prefetch.js';

const $ = selector => document.querySelector(selector);

startAtTop();
const still = initStill($('#pour'));
renderSections();
lockStageHeight($('.stage'));
const pour = still.active ? null : initPourBanner($('#pour'), { held: entryWanted(), onFail: still.show });
const spinePour = still.active ? null : initSpinePour($('#project-deck'));
const unknownWarm = initUnknownPanel($('#project-deck'), !still.active);
const floaters = loadFloaters(pour);
const booted = endBoot([
  document.fonts.ready,
  pour?.warm,
  spinePour?.warm,
  unknownWarm,
  prefetchAssets($('.boards')),
  floaters,
]);
const entered = initEntry(pour, booted);
const hud = initHud($('.stage'), pour);
initPaletteKeys(pour, hud.showPalette);
initFloaters($('.stage'), floaters, pour, entered);
initHeroMenu($('.menu-nav'), $('.hero'));
initHeaderNav($('.nav'));
initClock($('#clock'));
initCursor($('.cursor'));
initCursorRing($('.cursor'));
initMotionButton($('.motion'));
initVersion($('#version'));
initGreeting($('#greeting'));
initAccordion($('#project-deck'));
initTileVideos($('#project-deck'));
initPixelScroll(['#project-deck > .panel', '.board-more .cols > .panel']);
initPixelTabs($('#project-deck'));
still.watch(entered.then(entryOver), [pour, spinePour]);
