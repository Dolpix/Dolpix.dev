export const tape = (text = 'Redacted', note = 'Data<br />pending') =>
  `<span class="tape"><b>${text}</b><i>${note}</i></span>`;

export const tile = ({ area, tone = 'ink', label, title, body = '', attrs = '', extra = '', image = '', media = '' }, i = 0) => {
  const head = label ? `<span class="tile-label tag">${label}</span>` : '';
  const name = title ? `<b class="tile-title">${title}</b>` : '';
  const pic = image ? `;background-image:url('${image}')` : '';
  const cls = image ? `${extra} has-image` : extra;
  return `<div class="tile tone-${tone}${cls}" style="grid-area:${area};--i:${i}${pic}" ${attrs}>${media}<span class="tile-cap">${head}${name}${body}</span></div>`;
};

export const ticker = (words, area = 'tick') => {
  const list = [words].flat();
  const run = Array.from({ length: 12 }, (_, i) => `<span>${list[i % list.length]}</span><i></i>`).join('');
  return `<div class="ticker tag" style="grid-area:${area}" aria-hidden="true"><div><div>${run}</div><div>${run}</div></div></div>`;
};
