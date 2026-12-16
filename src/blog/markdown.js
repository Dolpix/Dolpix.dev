import { inline, escape } from './inline.js';

const figure = line => {
  const [, alt, src] = line.match(/^!\[([^\]]*)\]\(([^)]*)\)$/);
  const media = src ? `<img src="${src}" alt="${escape(alt)}" loading="lazy" />` : '<span class="slot"></span>';
  return `<figure>${media}${alt ? `<figcaption>${inline(alt)}</figcaption>` : ''}</figure>`;
};

const list = (lines, ordered) => {
  const tag = ordered ? 'ol' : 'ul';
  const items = lines.map(l => `<li>${inline(l.replace(/^(\d+\.|[-*])\s+/, ''))}</li>`).join('');
  return `<${tag}>${items}</${tag}>`;
};

const BLOCKS = [
  [/^```/, (lines, i) => {
    const end = lines.findIndex((l, j) => j > i && /^```/.test(l));
    const stop = end < 0 ? lines.length : end;
    const lang = lines[i].slice(3).trim();
    const code = escape(lines.slice(i + 1, stop).join('\n'));
    return [`<pre${lang ? ` data-lang="${lang}"` : ''}><code>${code}</code></pre>`, stop + 1];
  }],
  [/^#{1,4}\s/, (lines, i) => {
    const [, hashes, text] = lines[i].match(/^(#+)\s+(.*)$/);
    const level = Math.min(4, hashes.length + 1);
    return [`<h${level}>${inline(text)}</h${level}>`, i + 1];
  }],
  [/^!\[[^\]]*\]\([^)]*\)$/, (lines, i) => [figure(lines[i]), i + 1]],
  [/^(---|\*\*\*)$/, (lines, i) => ['<hr />', i + 1]],
  [/^>\s?/, (lines, i) => take(lines, i, l => /^>/.test(l), group => `<blockquote><p>${inline(group.map(l => l.replace(/^>\s?/, '')).join(' '))}</p></blockquote>`)],
  [/^[-*]\s/, (lines, i) => take(lines, i, l => /^[-*]\s/.test(l), g => list(g, false))],
  [/^\d+\.\s/, (lines, i) => take(lines, i, l => /^\d+\.\s/.test(l), g => list(g, true))],
  [/^</, (lines, i) => take(lines, i, l => l.trim() !== '', g => g.join('\n'))],
];

const take = (lines, i, keep, render) => {
  let j = i;
  while (j < lines.length && keep(lines[j])) j++;
  return [render(lines.slice(i, j)), j];
};

const isStart = line => line.trim() === '' || BLOCKS.some(([re]) => re.test(line));

export const markdown = source => {
  const lines = source.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (lines[i].trim() === '') { i++; continue; }
    const block = BLOCKS.find(([re]) => re.test(lines[i]));
    if (block) {
      const [html, next] = block[1](lines, i);
      out.push(html);
      i = next;
      continue;
    }
    let j = i + 1;
    while (j < lines.length && !isStart(lines[j])) j++;
    out.push(`<p>${inline(lines.slice(i, j).join(' '))}</p>`);
    i = j;
  }
  return out.join('\n');
};
