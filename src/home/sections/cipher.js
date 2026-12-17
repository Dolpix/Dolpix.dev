const KANA = 'アカナヲロムキサシスセタチツテトノハヒフヘホマミメモヤユヨラリルレワンあいうえおかきくけこさしすせそたちつてとなにぬねのまみむめも';
const KANJI = '秘密禁止開発中機密封印闇影鍵扉隠幻夢鬼死虚無嘘見立入未公近日内緒';

const PHRASES = [
  ['秘密', '禁止', '機密', '内緒', '封印', '嘘', '闇', '鍵'],
  ['開発中', '立入禁止', '見るな', '近日公開', '内緒だよ', '未公開', '閲覧禁止', '隠し扉', '準備中', '発見した'],
  ['見てはいけない', 'ここは秘密の場所', '開発中につき立入禁止', 'なぜここにいる', '嘘をつくな', '隠しステージ発見'],
];

const hash = n => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const from = (set, r) => set[Math.floor(r * set.length)];

const sum = text => [...text].reduce((a, c) => a + c.charCodeAt(0) * 31, 7);

export const glyph = seed => {
  const r = hash(seed), s = hash(seed + 1.7);
  return { ch: from(r < .6 ? KANJI : KANA, s), look: '' };
};

const tier = text => (text.length <= 4 ? 0 : text.length <= 9 ? 1 : 2);

const char = ch => `<em class="g">${ch}</em>`;

export const cipher = text => {
  const trimmed = text.trim();
  if (!trimmed) return text;
  const phrase = from(PHRASES[tier(trimmed)], hash(sum(trimmed)));
  return [...phrase].map(char).join('');
};

export const cipherLines = html => html.split('<br />').map(cipher).join('<br />');
