const entry = e => `
  <article class="cv-item">
    <div class="cv-line"><b>${e.title}</b><span class="mono">${e.dates}</span></div>
    <p class="cv-sub">${e.place}</p>
  </article>`;

export const education = items => items.length ? items.map(entry).join('') : '';
