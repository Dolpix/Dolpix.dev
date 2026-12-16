const jam = j => `
  <li>
    <b>${j.name}</b>
    <span>${j.event}</span>
    <span>${j.role}${j.note ? ` · <em>${j.note}</em>` : ''}</span>
  </li>`;

export const jams = items => `<ul class="cv-jams">${items.map(jam).join('')}</ul>`;
