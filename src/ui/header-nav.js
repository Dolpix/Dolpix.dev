export const initHeaderNav = nav => {
  const links = [...nav.querySelectorAll('a')].filter(a => a.hash);
  const byId = Object.fromEntries(links.map(a => [a.hash.slice(1), a]));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach(a => a.classList.toggle('on', a === byId[entry.target.id]));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });

  [...Object.keys(byId), 'contact'].forEach(id => {
    const target = document.getElementById(id);
    if (target) observer.observe(target);
  });
};
