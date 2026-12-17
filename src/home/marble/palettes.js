export const PALETTES = {
  warden: ['#17172f', '#45306f', '#f0e5d6', '#bf2640', '#e49aa3'],
  sumi: ['#121214', '#3d3d44', '#ecebe6', '#8a8a90', '#c4c4c8'],
  tide: ['#0d1f30', '#2b6b7c', '#eef0ea', '#e0715a', '#f3b09b'],
};

const toRgb = hex => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
};

export const paletteData = name =>
  new Float32Array((PALETTES[name] ?? PALETTES.warden).flatMap(toRgb));
