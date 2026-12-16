export const block = (title, body) => body ? `
  <section class="cv-block">
    <h2 class="cv-head tag">${title}</h2>
    ${body}
  </section>` : '';
