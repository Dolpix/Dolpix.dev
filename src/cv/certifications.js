const entry = c => `<li><b>${c.title}</b><span>${c.dates}</span></li>`;

export const certifications = items => items.length ? `<ul class="cv-jams">${items.map(entry).join('')}</ul>` : '';
