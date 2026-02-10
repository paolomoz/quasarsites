import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isAutoPlay = block.classList.contains('autoplay');
  const isDots = block.classList.contains('dots');
  const isArrows = block.classList.contains('arrows');

  const slides = block.querySelectorAll(':scope > div');

  if (slides.length === 0) return;

  // Create carousel container
  const carousel = document.createElement('div');
  carousel.className = 'carousel-container';

  // Create slides wrapper
  const slidesWrapper = document.createElement('div');
  slidesWrapper.className = 'carousel-slides';

  let slideIndex = 0;

  // Process each slide
  slides.forEach((slide, index) => {
    const slideDiv = document.createElement('div');
    slideDiv.className = 'carousel-slide';
    if (index === 0) slideDiv.classList.add('active');
    slideDiv.setAttribute('data-slide', index);

    // Move content into slide
    const picture = slide.querySelector('picture');
    const img = slide.querySelector('img');

    if (picture) {
      slideDiv.append(picture);
    } else if (img) {
      slideDiv.append(img);
    }

    // Move text content if exists
    const textContent = slide.querySelector('p') || slide.querySelector('h3');
    if (textContent) {
      const caption = document.createElement('div');
      caption.className = 'carousel-caption';
      caption.append(textContent.cloneNode(true));
      slideDiv.append(caption);
    }

    slidesWrapper.append(slideDiv);
  });

  carousel.append(slidesWrapper);

  // Add navigation arrows if enabled
  if (isArrows) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-btn carousel-prev';
    prevBtn.setAttribute('aria-label', 'Previous slide');
    prevBtn.innerHTML = '&#10094;';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-btn carousel-next';
    nextBtn.setAttribute('aria-label', 'Next slide');
    nextBtn.innerHTML = '&#10095;';

    carousel.append(prevBtn, nextBtn);

    prevBtn.addEventListener('click', () => {
      goToSlide(slideIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(slideIndex + 1);
    });
  }

  // Add dots if enabled
  if (isDots) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      if (index === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
      });
      dotsContainer.append(dot);
    });

    carousel.append(dotsContainer);
  }

  // Go to slide function
  function goToSlide(n) {
    const allSlides = carousel.querySelectorAll('.carousel-slide');
    const allDots = carousel.querySelectorAll('.carousel-dot');

    slideIndex = (n + allSlides.length) % allSlides.length;

    allSlides.forEach((slide) => {
      slide.classList.remove('active');
    });
    allDots.forEach((dot) => {
      dot.classList.remove('active');
    });

    allSlides[slideIndex].classList.add('active');
    if (allDots.length > 0) {
      allDots[slideIndex].classList.add('active');
    }
  }

  // Auto-play functionality
  if (isAutoPlay) {
    let autoPlayInterval = setInterval(() => {
      const allSlides = carousel.querySelectorAll('.carousel-slide');
      slideIndex = (slideIndex + 1) % allSlides.length;
      goToSlide(slideIndex);
    }, 5000);

    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
      clearInterval(autoPlayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
      autoPlayInterval = setInterval(() => {
        const allSlides = carousel.querySelectorAll('.carousel-slide');
        slideIndex = (slideIndex + 1) % allSlides.length;
        goToSlide(slideIndex);
      }, 5000);
    });
  }

  // Replace block content with carousel
  block.replaceChildren(carousel);
}