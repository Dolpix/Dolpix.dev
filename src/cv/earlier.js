const entry = e => `<li><span><b>${e.role}</b>, ${e.org}</span><span class="mono">${e.dates}</span></li>`;

export const earlier = items => items.length ? `<ul class="cv-earlier">${items.map(entry).join('')}</ul>` : '';
