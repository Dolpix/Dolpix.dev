const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const RULES = [
  [/`([^`]+)`/g, (_, c) => `<code>${c}</code>`],
  [/!\[([^\]]*)\]\(([^)]*)\)/g, (_, alt, src) => (src ? `<img src="${src}" alt="${alt}" loading="lazy" />` : '<span class="slot"></span>')],
  [/\[([^\]]+)\]\(([^)]+)\)/g, (_, text, href) => `<a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`],
  [/\*\*([^*]+)\*\*/g, (_, t) => `<strong>${t}</strong>`],
  [/(^|[^*])\*([^*]+)\*/g, (_, pre, t) => `${pre}<em>${t}</em>`],
];

export const inline = text => {
  const codes = [];
  const held = escape(text).replace(/`[^`]+`/g, m => `\u0000${codes.push(m) - 1}\u0000`);
  const done = RULES.slice(1).reduce((s, [re, fn]) => s.replace(re, fn), held);
  return done.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[i].replace(RULES[0][0], RULES[0][1]));
};

export { escape };
