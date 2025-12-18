import { select, selectAll } from './utils.js';

export const initNavigation = () => {
  const toggle = select('.menu-toggle');
  const links = select('.links');
  const navLinks = selectAll('[data-nav-link]');

  if (!toggle || !links) return;

  const closeMenu = () => {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      closeMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 767) closeMenu();
  });
};
