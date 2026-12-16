export const html = (strings, ...values) =>
  strings.reduce((out, s, i) => out + s + (i < values.length ? [values[i]].flat().join('') : ''), '');

export const fill = (selector, markup) => {
  const el = document.querySelector(selector);
  if (el) el.innerHTML = [markup].flat().join('');
};
