const NEAR = .1;

const idle = fn => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));

const entryOver = () => new Promise(resolve => {
  const root = document.documentElement;
  if (!root.classList.contains('entry')) return resolve();
  const watch = new MutationObserver(() => {
    if (root.classList.contains('entry')) return;
    watch.disconnect();
    resolve();
  });
  watch.observe(root, { attributes: true, attributeFilter: ['class'] });
});

export const warmUp = near => new Promise(resolve => {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    seen?.disconnect();
    resolve();
  };
  const seen = near && new IntersectionObserver(([entry]) => { if (entry.intersectionRatio >= NEAR) go(); }, { threshold: NEAR });
  seen?.observe(near);
  entryOver().then(() => idle(go));
});

export const later = (ready, start) => {
  let live = null, stopped = false;
  ready.then(() => { if (!stopped) live = start(); });
  return { stop: () => { stopped = true; live?.stop(); } };
};
