const PALETTES = ['lagoon', 'orchid', 'warden', 'sage'];

export const initPaletteKeys = (pour, onChange) => {
  if (!pour) return;

  window.addEventListener('keydown', e => {
    if (e.target !== document.body) return;
    const index = Number(e.key) - 1;
    const palette = PALETTES[index];
    if (!palette) return;
    pour.setPalette(palette);
    onChange(index, palette);
  });
};
