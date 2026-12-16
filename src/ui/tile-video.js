const still = matchMedia('(prefers-reduced-motion: reduce)');

const watch = video => {
  const panel = video.closest('.panel');
  const end = Number(video.dataset.end) || Infinity;
  const start = Number(video.dataset.start) || 0;
  let seen = false;

  const sync = () => {
    const on = seen && !still.matches && (!panel || panel.classList.contains('open'));
    if (on && video.paused) video.play().catch(() => {});
    if (!on && !video.paused) video.pause();
  };

  video.addEventListener('timeupdate', () => {
    if (video.currentTime >= end) video.currentTime = start;
  });
  video.addEventListener('loadedmetadata', () => {
    if (start && video.currentTime < start) video.currentTime = start;
  }, { once: true });

  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    sync();
  }).observe(video);
  if (panel) new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ['class'] });
  still.addEventListener('change', sync);
};

export const initTileVideos = root => root?.querySelectorAll('.tile-video').forEach(watch);
