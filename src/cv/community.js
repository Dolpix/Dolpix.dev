const entry = c => `<li><b>${c.name}</b><span>${c.text}</span></li>`;

export const community = items => items.length ? `<ul class="cv-jams">${items.map(entry).join('')}</ul>` : '';
