const FENCE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;

const value = v => (v === 'true' ? true : v === 'false' ? false : v.replace(/^["']|["']$/g, ''));

const fields = block => Object.fromEntries(block.split(/\r?\n/)
  .map(line => line.match(/^(\w+):\s*(.*)$/))
  .filter(Boolean)
  .map(([, k, v]) => [k, value(v.trim())]));

export const readPost = raw => {
  const match = raw.match(FENCE);
  const meta = match ? fields(match[1]) : {};
  return {
    title: 'Untitled',
    date: '',
    tag: 'Thoughts',
    summary: '',
    cover: '',
    ...meta,
    body: match ? raw.slice(match[0].length) : raw,
  };
};
