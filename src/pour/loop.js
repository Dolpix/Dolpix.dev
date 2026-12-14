export const startLoop = (canvas, fps, draw) => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const step = 1000 / fps;
  let visible = true;
  let last = 0;

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(canvas);

  const frame = t => {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = t; return; }
    if (t - last < step - 1) return;
    const dt = Math.min(.1, (t - last) / 1000);
    last = t;
    draw(reduced ? 0 : dt, reduced);
  };
  requestAnimationFrame(frame);
};
