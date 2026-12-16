export const actions = () => `
  <div class="cv-actions mono">
    <a href="/" class="cv-back">← Back to site</a>
    <button type="button" class="cv-print">Save as PDF ↓&#xFE0E;</button>
  </div>`;

export const initActions = root => {
  root.querySelector('.cv-print').addEventListener('click', () => print());
};
