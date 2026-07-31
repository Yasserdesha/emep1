// Main Application Entry Point
import { initHeroCanvas } from './src/modules/heroCanvas.js';
import { initI18n } from './src/modules/i18n.js';
import { initContact } from './src/modules/contact.js';
import { initNav } from './src/modules/nav.js';
import { initExpertiseCards } from './src/modules/expertise.js';
import { initProjects } from './src/modules/projects.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeroCanvas();
  initI18n();
  initContact();
  initNav();
  initExpertiseCards();
  initProjects();
});


