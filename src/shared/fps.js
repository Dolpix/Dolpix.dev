const SAMPLE_MS = 500;

export const initFps = () => {
  if (!new URLSearchParams(location.search).has('fps')) return;
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:10000;padding:4px 8px;background:#000;color:#5cd6ff;font:600 13px/1.3 monospace;pointer-events:none;white-space:pre';
  document.body.append(box);
  let frames = 0, worst = 0, last = performance.now(), from = last;

  const tick = now => {
    frames++;
    worst = Math.max(worst, now - last);
    last = now;
    if (now - from >= SAMPLE_MS) {
      const canvas = document.querySelector('#pour');
      box.textContent = `${Math.round(frames * 1000 / (now - from))} fps  worst ${Math.round(worst)} ms\npour ${canvas?.width ?? 0}x${canvas?.height ?? 0}  dpr ${devicePixelRatio}`;
      frames = worst = 0;
      from = now;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
