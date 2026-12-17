const probe = document.createElement('canvas').getContext('2d');

export const wrapGlyph = (host, letter) => {
  const text = host?.textContent ?? '';
  const at = text.indexOf(letter);
  if (at < 0) return null;
  const glyph = document.createElement('span');
  glyph.className = 'opal-o';
  glyph.textContent = letter;
  host.replaceChildren(text.slice(0, at), glyph, text.slice(at + 1));
  return glyph;
};

export const measureGlyph = glyph => {
  const style = getComputedStyle(glyph);
  probe.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const ink = probe.measureText(glyph.textContent);
  const box = glyph.getBoundingClientRect();
  const spacing = parseFloat(style.letterSpacing) || 0;
  const baseline = box.top + ink.fontBoundingBoxAscent;
  const top = baseline - ink.actualBoundingBoxAscent;
  const bottom = baseline + ink.actualBoundingBoxDescent;
  return { x: box.left + (box.width - spacing) / 2, y: (top + bottom) / 2, size: bottom - top, ascent: ink.fontBoundingBoxAscent };
};
