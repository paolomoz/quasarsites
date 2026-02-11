import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isAutoplay = block.classList.contains('autoplay');
  const isPagination = block.classList.contains('pagination');
  const isNavigation = block.classList.contains('navigation');

  const slides = block.querySelectorAll(':scope > div');
  if (slides.length === 0) return;

  // Create carousel wrapper
  const carousel = document.createElement('div');
  carousel.className = 'carousel-wrapper';

  // Create slides container
  const slidesContainer = document.createElement('div');
  slidesContainer.className = 'carousel-slides';

  let currentSlide = 0;
  const totalSlides = slides.length;

  // Process each slide
  slides.forEach((slide, index) => {
    const slideElement = document.createElement('div');
    slideElement.className = 'carousel-slide';
    if (index === 0) slideElement.classList.add('active');

    // Move all content from the original slide div into the new slide element
    const children = Array.from(slide.children);
    slideElement.append(...children);

    slidesContainer.append(slideElement);
  });

  carousel.append(slidesContainer);

  // Create navigation controls if needed
  if (isNavigation) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-nav carousel-prev';
    prevBtn.setAttribute('aria-label', 'Previous slide');
    prevBtn.textContent = '❮';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-nav carousel-next';
    nextBtn.setAttribute('aria-label', 'Next slide');
    nextBtn.textContent = '❯';

    prevBtn.addEventListener('click', () => {
      goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    });

    nextBtn.addEventListener('click', () => {
      goToSlide((currentSlide + 1) % totalSlides);
    });

    carousel.append(prevBtn, nextBtn);
  }

  // Create pagination dots if needed
  if (isPagination) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    for (let i = 0; i < totalSlides; i += 1) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      if (i === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.dataset.slide = i;

      dot.addEventListener('click', () => {
        goToSlide(i);
      });

      dotsContainer.append(dot);
    }

    carousel.append(dotsContainer);
  }

  // Replace original slides with decorated carousel
  slides[0].replaceWith(carousel);
  slides.forEach((slide, index) => {
    if (index > 0) slide.remove();
  });

  /**
   * Navigate to a specific slide
   * @param {number} slideIndex the slide index
   */
  function goToSlide(slideIndex) {
    currentSlide = slideIndex;

    const allSlides = slidesContainer.querySelectorAll('.carousel-slide');
    allSlides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlide);
    });

    if (isPagination) {
      const allDots = carousel.querySelectorAll('.carousel-dot');
      allDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
      });
    }
  }

  /**
   * Auto-advance to next slide
   */
  function autoAdvance() {
    goToSlide((currentSlide + 1) % totalSlides);
  }

  // Setup autoplay if enabled
  let autoplayInterval;
  if (isAutoplay) {
    autoplayInterval = setInterval(autoAdvance, 4000);

    // Pause autoplay on interaction
    carousel.addEventListener('mouseenter', () => {
      clearInterval(autoplayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
      autoplayInterval = setInterval(autoAdvance, 4000);
    });

    // Pause autoplay on keyboard navigation
    carousel.addEventListener('keydown', () => {
      clearInterval(autoplayInterval);
      autoplayInterval = setInterval(autoAdvance, 4000);
    });
  }
}