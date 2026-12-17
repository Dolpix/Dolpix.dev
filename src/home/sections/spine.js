import { html } from './dom.js';

const split = title => {
  if (Array.isArray(title)) return `${title[0]}<span class="spine-hollow">${title.slice(1).join('')}</span>`;
  const [first, ...rest] = title.split(' ');
  return rest.length ? `${first} <span class="spine-hollow">${rest.join(' ')}</span>` : first;
};

const inner = ({ title, foot }) => html`
  <span class="spine-in">
    <span class="spine-text">
      <b class="spine-title">${split(title)}</b>
    </span>
    <span class="spine-foot tag"><i class="checker"></i>${foot}</span>
  </span>`;

export const spine = (data, open) => open === undefined
  ? `<div class="spine">${inner(data)}</div>`
  : `<button class="spine" type="button" aria-expanded="${open}"><i class="grip" aria-hidden="true"></i>${inner(data)}</button>`;
