export const select = (selector, root = document) => root.querySelector(selector);

export const selectAll = (selector, root = document) => [...root.querySelectorAll(selector)];

export const clampIndex = (index, length) => {
  if (length === 0) return 0;
  if (index < 0) return length - 1;
  if (index >= length) return 0;
  return index;
};

export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
