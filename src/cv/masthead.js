export const masthead = cv => `
  <header class="cv-mast">
    <h1 class="cv-name">${cv.name} <span>${cv.handle}</span></h1>
    <p class="cv-titles">${cv.titles.map(t => `<span>${t}</span>`).join('')}</p>
    <ul class="cv-contact mono">${cv.contact.map(c => `<li>${c.href ? `<a href="${c.href}">${c.label}</a>` : c.label}</li>`).join('')}</ul>
  </header>`;
