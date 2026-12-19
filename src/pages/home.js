import '../styles/home/index.css';
import { initPourBanner } from '../home/ui/pour-banner.js';
import { initHud } from '../home/ui/hud.js';
import { initPaletteKeys } from '../home/ui/palette-keys.js';
import { initHeroMenu } from '../home/ui/hero-menu.js';
import { initHeaderNav } from '../home/ui/header-nav.js';
import { initClock } from '../shared/clock.js';
import { initCursor } from '../shared/cursor.js';
import { initCursorRing } from '../shared/cursor-ring.js';
import { lockStageHeight } from '../home/ui/stage-lock.js';
import { initMotionButton } from '../home/ui/motion-button.js';
import { initVersion } from '../shared/version.js';
import { initGreeting } from '../home/ui/greeting.js';
import { loadFloaters, initFloaters } from '../home/ui/floaters.js';
import { startAtTop } from '../home/ui/scroll-top.js';
import { entryWanted, initEntry } from '../home/ui/entry.js';
import { renderSections } from '../home/sections/index.js';
import { initUnknownPanel } from '../home/ui/unknown-panel.js';
import { initAccordion } from '../home/ui/accordion.js';
import { initTileVideos } from '../home/ui/tile-video.js';
import { initSpinePour } from '../home/ui/spine-pour.js';
import { initPixelScroll } from '../home/ui/pixel-scroll.js';
import { initPixelTabs } from '../home/ui/pixel-tabs.js';
import { initStill } from '../home/ui/still.js';
import { entryOver } from '../home/ui/warm-up.js';
import { endBoot } from '../shared/boot.js';
import { prefetchAssets, fetchAssets } from '../home/ui/prefetch.js';
import { onPhone } from '../home/perf/phone.js';
import { initFps } from '../shared/fps.js';

const $ = selector => document.querySelector(selector);

startAtTop();
const still = initStill($('#pour'));
renderSections();
lockStageHeight($('.stage'));
const pour = still.active ? null : initPourBanner($('#pour'), { held: entryWanted(), onFail: still.show });
const spinePour = still.active ? null : initSpinePour($('#project-deck'));
const unknownWarm = initUnknownPanel($('#project-deck'), !still.active);
const floaters = loadFloaters(pour);
const phone = onPhone();
const booted = endBoot(phone ? [document.fonts.ready, pour?.warm] : [
  document.fonts.ready,
  pour?.warm,
  spinePour?.warm,
  unknownWarm,
  prefetchAssets($('.boards')),
  floaters,
]);
const entered = initEntry(pour, booted);
if (phone) entered.then(entryOver).then(() => fetchAssets($('.boards')));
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
initFps();
initGreeting($('#greeting'));
initAccordion($('#project-deck'));
initTileVideos($('#project-deck'));
initPixelScroll(['#project-deck > .panel', '.board-more .cols > .panel']);
initPixelTabs($('#project-deck'));
still.watch(entered.then(entryOver), [pour, spinePour]);
