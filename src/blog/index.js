import { posts } from '../content/posts.js';
import { masthead } from './masthead.js';
import { postList } from './list.js';
import { postView } from './post.js';
import { initFilter } from './filter.js';
import { initRouter } from './router.js';
import { initToc } from './toc.js';

const render = root => {
  const slug = new URLSearchParams(location.search).get('post');
  const post = slug && postView(posts, slug);
  if (post) {
    const p = posts.find(x => x.slug === slug);
    document.title = `${p.title} · Dolpix`;
    root.innerHTML = post;
    initToc(root);
    return;
  }
  document.title = 'Blog · Dolpix';
  root.innerHTML = `${masthead()}<section class="index">${postList(posts)}</section>`;
  initToc(root);
  initFilter(root);
};

export const initBlog = root => {
  render(root);
  initRouter(root, () => render(root));
};
