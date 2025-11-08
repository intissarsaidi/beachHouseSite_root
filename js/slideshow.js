import { clampIndex, select, selectAll } from './utils.js';

export const initSlideshow = () => {
  const slideshow = select('[data-slideshow]');
  if (!slideshow) return;

  const slides = selectAll('[data-slide]', slideshow);
  const dots = selectAll('[data-slide-to]');
  let slideIndex = 0;

  const showSlide = (nextIndex) => {
    slideIndex = clampIndex(nextIndex, slides.length);

    slides.forEach((slide, index) => {
      const isActive = index === slideIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
    });

    dots.forEach((dot, index) => {
      const isActive = index === slideIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  };

  selectAll('[data-slide-change]', slideshow).forEach((control) => {
    control.addEventListener('click', () => {
      showSlide(slideIndex + Number(control.dataset.slideChange));
    });
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slideTo) - 1);
    });
  });

  slideshow.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showSlide(slideIndex - 1);
    if (event.key === 'ArrowRight') showSlide(slideIndex + 1);
  });

  showSlide(slideIndex);

  // Keep the original global controls available for existing integrations.
  window.plusSlides = (amount) => showSlide(slideIndex + amount);
  window.currentSlide = (number) => showSlide(number - 1);
};
