import { cv } from '../../content/cv.js';
import { block } from './block.js';
import { masthead } from './masthead.js';
import { experience } from './experience.js';
import { projects } from './projects.js';
import { jams } from './jams.js';
import { skills } from './skills.js';
import { education } from './education.js';
import { community } from './community.js';
import { earlier } from './earlier.js';
import { certifications } from './certifications.js';
import { actions, initActions } from './actions.js';

export const initCv = root => {
  root.innerHTML = `
    ${actions()}
    <article class="cv-sheet">
      ${masthead(cv)}
      <p class="cv-profile">${cv.profile}</p>
      <div class="cv-cols">
        <div class="cv-main">
          ${block('Experience', experience(cv.experience) + earlier(cv.earlier))}
          ${block('Projects', projects(cv.projects))}
          ${block('Game jams', jams(cv.jams))}
        </div>
        <aside class="cv-side">
          ${block('Skills', skills(cv.skills))}
          ${block('Community', community(cv.community))}
          ${block('Certifications', certifications(cv.certifications))}
          ${block('Education', education(cv.education))}
        </aside>
      </div>
    </article>`;
  initActions(root);
};
