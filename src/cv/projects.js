const name = p => p.href ? `<a href="${p.href}">${p.name}</a>` : p.name;

const project = p => `
  <article class="cv-item">
    <div class="cv-line"><b>${name(p)}</b><span class="mono">${p.meta}</span></div>
    <p>${p.text}</p>
  </article>`;

export const projects = items => items.map(project).join('');
