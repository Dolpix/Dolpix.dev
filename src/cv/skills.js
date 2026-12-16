const group = g => `<div class="cv-skill"><span class="mono">${g.group}</span><p>${g.items.join(', ')}</p></div>`;

export const skills = groups => groups.map(group).join('');
