export const initHeroMenu = (menu, hero) => {
  const items = [...menu.querySelectorAll('a')];
  let selected = 0;
  let heroVisible = true;

  const select = i => {
    selected = (i + items.length) % items.length;
    items.forEach((a, k) => a.classList.toggle('on', k === selected));
  };

  new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting; }, { threshold: .15 }).observe(hero);

  items.forEach((a, i) => a.addEventListener('mouseenter', () => select(i)));

  window.addEventListener('keydown', e => {
    if (!heroVisible || e.target !== document.body) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); select(selected + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); select(selected - 1); }
    if (e.key === 'Enter') items[selected].click();
  });
};
