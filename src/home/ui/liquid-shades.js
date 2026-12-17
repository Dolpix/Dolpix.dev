const toHsl = hex => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
};

const toHex = ([h, s, l]) => {
  const f = k => {
    const a = s * Math.min(l, 1 - l), t = (k + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(t - 3, 9 - t, 1))));
  };
  return `#${[f(0), f(8), f(4)].map(v => v.toString(16).padStart(2, '0')).join('')}`;
};

const clamp = v => Math.min(1, Math.max(0, v));

const STOPS = [
  [-14, 1.05, -.16],
  [0, 1, 0],
  [8, .9, .12],
  [-8, 1.1, -.08],
  [14, .8, .22],
  [20, .45, .36],
];

export const liquidShades = hex => {
  const [h, s, l] = toHsl(hex);
  return STOPS.map(([dh, ds, dl]) => toHex([(h + dh + 360) % 360, clamp(s * ds), clamp(l + dl)]));
};
