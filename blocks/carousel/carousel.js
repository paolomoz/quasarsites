import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isAutoplay = block.classList.contains('autoplay');
  const isFullscreen = block.classList.contains('fullscreen');

  const rows = block.querySelectorAll(':scope > div');
  const slides = [];

  // Extract slides from authored content
  rows.forEach((row) => {
    const picture = row.querySelector('picture');
    const img = row.querySelector('img');
    const caption = row.querySelector('p');

    if (picture || img) {
      slides.push({
        element: picture || img,
        caption: caption?.textContent || '',
      });
    }
  });

  if (slides.length === 0) {
    return;
  }

  // Create carousel structure
  const carousel = document.createElement('div');
  carousel.className = 'carousel-container';

  // Create slides wrapper
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'carousel-slides';

  // Create individual slide elements
  slides.forEach((slide, index) => {
    const slideDiv = document.createElement('div');
    slideDiv.className = 'carousel-slide';
    if (index === 0) slideDiv.classList.add('active');
    slideDiv.setAttribute('data-slide-index', index);

    const slideContent = document.createElement('div');
    slideContent.className = 'carousel-slide-content';

    // Re-use the existing picture/img element
    slideContent.append(slide.element);

    // Add caption if it exists
    if (slide.caption) {
      const captionDiv = document.createElement('div');
      captionDiv.className = 'carousel-caption';
      captionDiv.textContent = slide.caption;
      slideContent.append(captionDiv);
    }

    slideDiv.append(slideContent);
    slidesWrapper.append(slideDiv);
  });

  carousel.append(slidesWrapper);

  // Create navigation controls
  const navControls = document.createElement('div');
  navControls.className = 'carousel-controls';

  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'carousel-btn carousel-btn-prev';
  prevBtn.setAttribute('aria-label', 'Previous slide');
  prevBtn.textContent = '❮';
  prevBtn.addEventListener('click', () => navigateCarousel(-1));

  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'carousel-btn carousel-btn-next';
  nextBtn.setAttribute('aria-label', 'Next slide');
  nextBtn.textContent = '❯';
  nextBtn.addEventListener('click', () => navigateCarousel(1));

  navControls.append(prevBtn, nextBtn);

  // Create indicators (dots)
  const indicators = document.createElement('div');
  indicators.className = 'carousel-indicators';

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-indicator';
    if (index === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
    dot.setAttribute('data-slide-index', index);
    dot.addEventListener('click', () => goToSlide(index));
    indicators.append(dot);
  });

  carousel.append(navControls, indicators);

  // Replace block content with carousel
  block.replaceChildren(carousel);

  // Store carousel state
  let currentIndex = 0;
  let autoplayInterval;

  /**
   * Navigate carousel by steps
   * @param {number} direction steps to navigate (-1 or 1)
   */
  function navigateCarousel(direction) {
    stopAutoplay();
    const newIndex = (currentIndex + direction + slides.length) % slides.length;
    goToSlide(newIndex);
    if (isAutoplay) startAutoplay();
  }

  /**
   * Go to specific slide
   * @param {number} index slide index
   */
  function goToSlide(index) {
    currentIndex = index;

    // Update active slide
    block.querySelectorAll('.carousel-slide').forEach((slide) => {
      slide.classList.remove('active');
    });
    block.querySelector(`[data-slide-index="${index}"]`).classList.add('active');

    // Update active indicator
    block.querySelectorAll('.carousel-indicator').forEach((dot) => {
      dot.classList.remove('active');
    });
    block.querySelector(`.carousel-indicator[data-slide-index="${index}"]`).classList.add('active');

    // Trigger slide change animation
    slidesWrapper.style.transform = `translateX(-${index * 100}%)`;
  }

  /**
   * Start autoplay
   */
  function startAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
      navigateCarousel(1);
    }, 5000);
  }

  /**
   * Stop autoplay
   */
  function stopAutoplay() {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  }

  // Initialize autoplay if enabled
  if (isAutoplay) {
    startAutoplay();

    // Pause on hover/focus
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', startAutoplay);
  }

  // Add fullscreen variant support
  if (isFullscreen) {
    carousel.classList.add('carousel-fullscreen');
  }
}