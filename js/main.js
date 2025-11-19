import { initAnimations } from './animations.js';
import { initNavigation } from './navigation.js';
import { initSlideshow } from './slideshow.js';

const init = () => {
  initSlideshow();
  initNavigation();
  initAnimations();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
