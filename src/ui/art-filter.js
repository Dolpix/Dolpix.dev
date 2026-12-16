export const initArtFilter = root => {
  if (!root) return;
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const tiles = [...root.querySelectorAll('[data-type]')];

  root.addEventListener('click', e => {
    const button = e.target.closest('[data-filter]');
    if (!button) return;
    const type = button.dataset.filter;
    buttons.forEach(b => b.classList.toggle('on', b === button));
    tiles.forEach(t => t.classList.toggle('off', type !== 'All' && t.dataset.type !== type));
  });
};
