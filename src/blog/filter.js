export const initFilter = root => {
  const groups = [...root.querySelectorAll('.filter-group')];
  const leaves = [...root.querySelectorAll('.leaf')];
  const branches = [...root.querySelectorAll('.branch')];
  const picked = { tag: 'All', year: 'All' };

  const fits = el => Object.entries(picked).every(([k, v]) => v === 'All' || el.dataset[k] === v);

  const apply = () => {
    leaves.forEach(el => { el.hidden = !fits(el); });
    branches.forEach(b => { b.hidden = !b.querySelector('.leaf:not([hidden])'); });
  };

  groups.forEach(g => {
    const buttons = [...g.querySelectorAll('[data-filter]')];
    buttons.forEach(b => b.addEventListener('click', () => {
      picked[g.dataset.group] = b.dataset.filter;
      buttons.forEach(x => x.setAttribute('aria-pressed', x === b));
      apply();
    }));
  });
};
