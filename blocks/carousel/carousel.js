import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isAutoPlay = block.classList.contains('autoplay');
  const isTestimonial = block.classList.contains('testimonial');
  const isProduct = block.classList.contains('product');

  const slides = block.querySelectorAll(':scope > div');
  if (slides.length === 0) return;

  // Create carousel container
  const carousel = document.createElement('div');
  carousel.className = 'carousel-container';

  // Create slides wrapper
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'carousel-slides';

  // Process each slide
  slides.forEach((slide, index) => {
    const slideElement = document.createElement('div');
    slideElement.className = 'carousel-slide';
    slideElement.setAttribute('data-index', index);
    if (index === 0) slideElement.classList.add('active');

    // Move slide content
    const slideContent = document.createElement('div');
    slideContent.className = 'slide-content';

    // Process slide children (images, text, etc.)
    const children = Array.from(slide.children);
    children.forEach((child) => {
      const clonedChild = child.cloneNode(true);

      // Optimize images if they exist
      const img = clonedChild.querySelector('img');
      if (img) {
        const picture = createOptimizedPicture(
          img.src,
          img.alt || 'Slide image',
          false,
          [{ width: '750' }, { width: '1200' }],
        );
        img.replaceWith(picture);
      }

      slideContent.append(clonedChild);
    });

    slideElement.append(slideContent);
    slidesWrapper.append(slideElement);
  });

  carousel.append(slidesWrapper);

  // Create navigation buttons
  const prevBtn = document.createElement('button');
  prevBtn.className = 'carousel-btn carousel-prev';
  prevBtn.setAttribute('aria-label', 'Previous slide');
  prevBtn.textContent = '❮';

  const nextBtn = document.createElement('button');
  nextBtn.className = 'carousel-btn carousel-next';
  nextBtn.setAttribute('aria-label', 'Next slide');
  nextBtn.textContent = '❯';

  carousel.append(prevBtn, nextBtn);

  // Create indicator dots
  const dotsContainer = document.createElement('div');
  dotsContainer.className = 'carousel-dots';

  Array.from({ length: slides.length }).forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot';
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.setAttribute('data-index', index);
    dotsContainer.append(dot);
  });

  carousel.append(dotsContainer);

  // Replace block content with carousel
  block.replaceChildren(carousel);

  // Carousel functionality
  let currentIndex = 0;
  let autoPlayInterval;

  const updateSlide = (index) => {
    const allSlides = block.querySelectorAll('.carousel-slide');
    const allDots = block.querySelectorAll('.carousel-dot');

    allSlides.forEach((slide) => slide.classList.remove('active'));
    allDots.forEach((dot) => dot.classList.remove('active'));

    allSlides[index].classList.add('active');
    allDots[index].classList.add('active');

    currentIndex = index;
  };

  const nextSlide = () => {
    const allSlides = block.querySelectorAll('.carousel-slide');
    const nextIndex = (currentIndex + 1) % allSlides.length;
    updateSlide(nextIndex);
    if (isAutoPlay) resetAutoPlay();
  };

  const prevSlide = () => {
    const allSlides = block.querySelectorAll('.carousel-slide');
    const prevIndex = (currentIndex - 1 + allSlides.length) % allSlides.length;
    updateSlide(prevIndex);
    if (isAutoPlay) resetAutoPlay();
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlayInterval);
    if (isAutoPlay) {
      autoPlayInterval = setInterval(nextSlide, 5000);
    }
  };

  // Event listeners
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  const dots = block.querySelectorAll('.carousel-dot');
  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      updateSlide(index);
      if (isAutoPlay) resetAutoPlay();
    });
  });

  // Keyboard navigation
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });

  // Start autoplay if enabled
  if (isAutoPlay) {
    autoPlayInterval = setInterval(nextSlide, 5000);

    // Pause autoplay on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
    carousel.addEventListener('mouseleave', () => {
      autoPlayInterval = setInterval(nextSlide, 5000);
    });
  }

  // Make carousel focusable for keyboard nav
  carousel.setAttribute('tabindex', '0');
}