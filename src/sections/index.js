import { renderProjects } from './projects.js';
import { renderJams } from './jams.js';
import { renderArt } from './art.js';
import { renderAbout } from './about.js';

export const renderSections = () => {
  renderProjects();
  renderJams();
  renderArt();
  renderAbout();
};
