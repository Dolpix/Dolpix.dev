export const PALETTES = {
  lagoon: ['#0b2a5c', '#3fb7c9', '#1f6fb2', '#a9e3e6', '#c46a3a', '#eef0ea'],
  orchid: ['#2a0f5e', '#10b5a6', '#5b2bb5', '#4fe0c8', '#0d1a3a', '#e6e0f7'],
  warden: ['#17172f', '#bf2640', '#45306f', '#e49aa3', '#2d2550', '#f0e5d6'],
  sage: ['#3b5f5c', '#e2a46a', '#6f9a92', '#7b6f86', '#d9d6cc', '#f4f1ea'],
  ember: ['#1c0407', '#c3202c', '#5e0b14', '#f2955f', '#33060c', '#ffd9b8'],
};

const toRgb = hex => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
};

export const paletteData = name =>
  new Float32Array((Array.isArray(name) ? name : PALETTES[name] ?? PALETTES.lagoon).flatMap(toRgb));
