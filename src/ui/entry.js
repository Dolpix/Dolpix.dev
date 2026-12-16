import { pixelIn } from './pixel-in.js';

const CASCADE_AT = .25;
const SKIP_ON = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
const CASCADE = [
  ['.hud', 0],
  ['.wordmark', .1],
  ['.scan', .22],
  ['.deck', .32],
  ['.deck > .menu-nav', .4],
  ['.deck > .intro', .48],
  ['.deck > .plate', .56],
  ['.bar', .64],
  ['.rail', .7],
];

export const entryWanted = () => document.documentElement.classList.contains('entry');

export const initEntry = (pour, after = Promise.resolve()) => {
  const root = document.documentElement;
  clearTimeout(window.entryFallback);
  if (!entryWanted()) return Promise.resolve();
  if (!pour) {
    root.classList.remove('entry');
    return Promise.resolve();
  }

  let skipped = false;
  const wakers = new Set();
  const isSkipped = () => skipped;

  const wait = seconds => new Promise(resolve => {
    const wake = () => {
      clearTimeout(id);
      wakers.delete(wake);
      resolve();
    };
    const id = setTimeout(wake, seconds * 1000);
    wakers.add(wake);
    if (skipped) wake();
  });

  const skip = () => {
    if (skipped) return;
    skipped = true;
    pour.skip();
    [...wakers].forEach(wake => wake());
  };

  const offHero = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) return;
    skip();
    root.classList.remove('entry');
  });
  const hero = document.querySelector('.hero');
  if (hero) offHero.observe(hero);

  const stopListening = () => {
    SKIP_ON.forEach(type => removeEventListener(type, skip));
    offHero.disconnect();
  };
  SKIP_ON.forEach(type => addEventListener(type, skip, { passive: true }));

  const show = ([selector, delay]) => wait(delay)
    .then(() => Promise.all([...document.querySelectorAll(selector)].map(el => pixelIn(el, isSkipped))));

  const filled = pour.revealAt(CASCADE_AT);
  filled
    .then(() => Promise.all(CASCADE.map(show)))
    .then(() => {
      stopListening();
      root.classList.remove('entry');
    });

  after.then(() => pour.reveal());
  return filled;
};
