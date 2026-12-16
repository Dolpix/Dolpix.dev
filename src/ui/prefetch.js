const kept = [];
const URL_IN = /url\(["']?([^"')]+)["']?\)/;

const idle = () => new Promise(resolve => (window.requestIdleCallback
  ? requestIdleCallback(resolve, { timeout: 1000 })
  : setTimeout(resolve, 50)));

const sources = root => {
  const found = new Set();
  root.querySelectorAll('[style*="background-image"]').forEach(el => {
    const hit = el.getAttribute('style').match(URL_IN);
    if (hit) found.add(hit[1]);
  });
  root.querySelectorAll('img[src]').forEach(img => found.add(img.getAttribute('src')));
  root.querySelectorAll('video[poster]').forEach(video => found.add(video.getAttribute('poster')));
  found.delete('');
  return [...found];
};

const warm = async src => {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  try { await img.decode(); } catch {}
  return img;
};

export const prefetchAssets = async (root, ready) => {
  if (!root) return;
  await ready;
  for (const src of sources(root)) {
    await idle();
    kept.push(await warm(src));
  }
};
