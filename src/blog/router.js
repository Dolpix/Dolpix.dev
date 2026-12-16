import { swipe } from './swipe.js';

const inBlog = a => a.origin === location.origin && a.pathname === '/blog/' && !a.target && !a.hasAttribute('download');

const depth = search => (new URLSearchParams(search).get('post') ? 1 : 0);

export const initRouter = (root, render) => {
  let shown = location.search;
  const go = (dir, scroll = 0) => {
    render();
    scrollTo({ top: scroll, behavior: 'instant' });
    swipe(root, dir);
  };

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || !inBlog(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.search === location.search) {
      e.preventDefault();
      scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    e.preventDefault();
    if (a.hasAttribute('data-back') && history.state?.from === a.search) {
      history.back();
      return;
    }
    const dir = depth(a.search) >= depth(location.search) ? 1 : -1;
    history.replaceState({ ...history.state, y: scrollY }, '');
    history.pushState({ y: 0, from: location.search }, '', a.href);
    shown = location.search;
    go(dir);
  });

  addEventListener('popstate', e => {
    const dir = depth(location.search) >= depth(shown) ? 1 : -1;
    shown = location.search;
    go(dir, e.state?.y ?? 0);
  });

  history.replaceState({ y: scrollY }, '');
};
