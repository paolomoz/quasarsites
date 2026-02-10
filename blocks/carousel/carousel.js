import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isAutoplay = block.classList.contains('autoplay');
  const hasNavigation = !block.classList.contains('no-nav');
  const hasDots = !block.classList.contains('no-dots');
  const speed = parseInt(block.dataset.speed || '5000', 10);

  const items = block.querySelectorAll(':scope > div');
  if (items.length === 0) return;

  // Create carousel container
  const carousel = document.createElement('div');
  carousel.className = 'carousel-container';

  // Create slides wrapper
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'carousel-slides';

  // Process each item as a slide
  items.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    if (index === 0) {
      slide.classList.add('active');
    }
    slide.dataset.index = index;

    // Move existing content into slide
    const content = item.querySelectorAll(':scope > *');
    content.forEach((el) => {
      slide.append(el.cloneNode(true));
    });

    // Optimize images in slide
    const img = slide.querySelector('img');
    if (img && img.src) {
      const picture = createOptimizedPicture(
        img.src,
        img.alt || 'Carousel item',
        false,
        [{ width: '750' }, { width: '1200' }],
      );
      img.replaceWith(picture);
    }

    slidesWrapper.append(slide);
  });

  carousel.append(slidesWrapper);

  // Create navigation buttons if enabled
  if (hasNavigation) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-nav carousel-prev';
    prevBtn.setAttribute('aria-label', 'Previous slide');
    prevBtn.textContent = '❮';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-nav carousel-next';
    nextBtn.setAttribute('aria-label', 'Next slide');
    nextBtn.textContent = '❯';

    carousel.append(prevBtn, nextBtn);

    prevBtn.addEventListener('click', () => {
      goToSlide(slidesWrapper, (currentSlideIndex(slidesWrapper) - 1 + items.length) % items.length);
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(slidesWrapper, (currentSlideIndex(slidesWrapper) + 1) % items.length);
    });
  }

  // Create dot indicators if enabled
  if (hasDots) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    items.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      if (index === 0) {
        dot.classList.add('active');
      }
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.dataset.index = index;

      dot.addEventListener('click', () => {
        goToSlide(slidesWrapper, index);
        stopAutoplay();
      });

      dotsContainer.append(dot);
    });

    carousel.append(dotsContainer);
  }

  // Replace block content with carousel
  block.replaceChildren(carousel);

  // Setup autoplay if enabled
  let autoplayInterval;
  const stopAutoplay = () => {
    if (autoplayInterval) {
      clearInterval(autoplayInterval);
      autoplayInterval = null;
    }
  };

  const startAutoplay = () => {
    if (!isAutoplay) return;

    autoplayInterval = setInterval(() => {
      goToSlide(slidesWrapper, (currentSlideIndex(slidesWrapper) + 1) % items.length);
    }, speed);
  };

  // Pause autoplay on hover
  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

/**
 * Get the current slide index
 * @param {Element} slidesWrapper the slides wrapper
 * @returns {number} current index
 */
function currentSlideIndex(slidesWrapper) {
  const activeSlide = slidesWrapper.querySelector('.carousel-slide.active');
  return activeSlide ? parseInt(activeSlide.dataset.index, 10) : 0;
}

/**
 * Navigate to a specific slide
 * @param {Element} slidesWrapper the slides wrapper
 * @param {number} index the slide index
 */
function goToSlide(slidesWrapper, index) {
  const slides = slidesWrapper.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');

  // Update active slide
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });

  // Update active dot
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}