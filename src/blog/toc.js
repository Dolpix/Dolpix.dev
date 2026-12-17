import { slug } from './slug.js';
import { escape } from './inline.js';

let stop = null;

const entry = h => `<li><a href="#${h.id}" data-to="${h.id}">${escape(h.textContent)}</a></li>`;

const current = heads => {
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return heads.length - 1;
  const line = innerHeight * .3;
  let at = 0;
  heads.forEach((h, i) => { if (h.getBoundingClientRect().top <= line) at = i; });
  return at;
};

export const initToc = root => {
  stop?.();
  stop = null;
  const nav = root.querySelector('.toc');
  if (!nav) return;
  const heads = [...root.querySelectorAll('.prose h2, .prose h3')];
  if (heads.length < 2) { nav.remove(); return; }
  heads.forEach(h => { h.id = slug(h.textContent); });
  nav.innerHTML = `<span class="toc-label tag">Contents</span><ol>${heads.map(entry).join('')}</ol>`;
  const links = [...nav.querySelectorAll('a')];

  let shown = -1;
  let queued = false;
  const mark = () => {
    queued = false;
    const at = current(heads);
    if (at === shown) return;
    links[shown]?.classList.remove('on');
    links[at].classList.add('on');
    shown = at;
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(mark);
  };

  nav.addEventListener('click', e => {
    const a = e.target.closest('a[data-to]');
    if (!a) return;
    e.preventDefault();
    document.getElementById(a.dataset.to)?.scrollIntoView({ block: 'start' });
  });

  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  mark();
  stop = () => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onScroll);
  };
};
