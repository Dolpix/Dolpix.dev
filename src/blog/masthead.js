import { wordWall } from './words.js';

export const masthead = () => `
  <header class="masthead">
    <p class="mast-wall" aria-hidden="true">${wordWall()}</p>
    <h1 class="mast-title"><span>Devlogs +</span><span>breakdowns</span></h1>
    <p class="mast-sub">A place to share my thoughts, and dig into the work I’ve done over the years with more detail and technical breakdowns.</p>
    <span class="mast-spine" aria-hidden="true">Blog</span>
  </header>`;
