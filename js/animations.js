import { reducedMotion, selectAll } from './utils.js';

export const initAnimations = () => {
  document.documentElement.classList.add('js');
  if (reducedMotion()) return;

  const cards = selectAll('.feature');
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  cards.forEach((card) => observer.observe(card));
};
