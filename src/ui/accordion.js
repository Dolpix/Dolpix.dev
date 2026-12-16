export const initAccordion = deck => {
  if (!deck) return null;
  const panels = [...deck.querySelectorAll('.panel')];
  const stacked = matchMedia('(max-width: 900px)');

  const measure = () => {
    let spines = 0;
    panels.forEach(p => {
      const width = p.querySelector('.spine').offsetWidth;
      p.style.setProperty('--sw', `${width}px`);
      spines += width;
    });
    deck.style.setProperty('--open-w', `${deck.clientWidth - spines}px`);
  };

  const sizes = new ResizeObserver(measure);
  sizes.observe(deck);
  panels.forEach(p => {
    sizes.observe(p.querySelector('.spine'));
    p.querySelector('.mosaic').inert = !p.classList.contains('open');
  });

  const open = panel => {
    if (!panel || panel.classList.contains('open')) return;
    panels.forEach(p => {
      const on = p === panel;
      p.classList.toggle('open', on);
      p.querySelector('.spine').setAttribute('aria-expanded', on);
      p.querySelector('.mosaic').inert = !on;
    });
    if (stacked.matches) panel.scrollIntoView();
  };

  const step = by => {
    const at = panels.findIndex(p => p.classList.contains('open'));
    const next = panels[(at + by + panels.length) % panels.length];
    open(next);
    next.querySelector('.spine').focus({ preventScroll: true });
  };

  deck.addEventListener('click', e => {
    const spine = e.target.closest('.spine');
    if (spine) open(spine.parentElement);
  });

  deck.addEventListener('keydown', e => {
    const flip = stacked.matches ? 1 : -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(flip); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-flip); }
  });

  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link || link.hash.length < 2) return;
    const target = panels.find(p => p.dataset.anchor === link.hash.slice(1));
    if (!target) return;
    e.preventDefault();
    open(target);
    deck.scrollIntoView();
  });

  return { open };
};
