import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the carousel block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isGallery = block.classList.contains('gallery');
  const isVariants = block.classList.contains('variants');

  const items = block.querySelectorAll(':scope > div');

  if (items.length === 0) return;

  // Create carousel wrapper
  const wrapper = document.createElement('div');
  wrapper.className = 'carousel-wrapper';

  // Create carousel container
  const carousel = document.createElement('div');
  carousel.className = 'carousel-container';

  // Create slides
  const slides = [];
  items.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    if (index === 0) slide.classList.add('active');

    // Move content into slide
    const children = item.querySelectorAll(':scope > *');
    children.forEach((child) => {
      slide.append(child);
    });

    slides.push(slide);
    carousel.append(slide);
  });

  wrapper.append(carousel);

  // Create navigation controls (for gallery view)
  if (isGallery) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'carousel-control carousel-prev';
    prevBtn.setAttribute('aria-label', 'Previous slide');
    prevBtn.textContent = '‹';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'carousel-control carousel-next';
    nextBtn.setAttribute('aria-label', 'Next slide');
    nextBtn.textContent = '›';

    wrapper.append(prevBtn, nextBtn);

    let currentIndex = 0;

    const showSlide = (index) => {
      slides.forEach((slide) => {
        slide.classList.remove('active');
      });
      slides[index].classList.add('active');
      currentIndex = index;
    };

    prevBtn.addEventListener('click', () => {
      const newIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(newIndex);
    });

    nextBtn.addEventListener('click', () => {
      const newIndex = (currentIndex + 1) % slides.length;
      showSlide(newIndex);
    });
  }

  // Create dot indicators (for variants or gallery)
  if (isVariants || isGallery) {
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'carousel-dots';

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot';
      if (index === 0) dot.classList.add('active');
      dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
      dot.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');

      dot.addEventListener('click', () => {
        slides.forEach((s) => {
          s.classList.remove('active');
        });
        slides[index].classList.add('active');

        // Update all dots
        document.querySelectorAll('.carousel-dot').forEach((d, i) => {
          d.classList.toggle('active', i === index);
          d.setAttribute('aria-pressed', i === index ? 'true' : 'false');
        });
      });

      dotsContainer.append(dot);
    });

    wrapper.append(dotsContainer);
  }

  // Auto-play for variants (slower)
  if (isVariants && !isGallery) {
    let autoplayIndex = 0;

    const autoplay = setInterval(() => {
      slides.forEach((slide) => {
        slide.classList.remove('active');
      });
      autoplayIndex = (autoplayIndex + 1) % slides.length;
      slides[autoplayIndex].classList.add('active');

      // Update dots
      const dots = block.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === autoplayIndex);
        dot.setAttribute('aria-pressed', i === autoplayIndex ? 'true' : 'false');
      });
    }, 4000);

    wrapper.addEventListener('mouseenter', () => {
      clearInterval(autoplay);
    });

    wrapper.addEventListener('mouseleave', () => {
      clearInterval(autoplay);
      // Resume autoplay
      setTimeout(() => {
        setInterval(() => {
          slides.forEach((slide) => {
            slide.classList.remove('active');
          });
          autoplayIndex = (autoplayIndex + 1) % slides.length;
          slides[autoplayIndex].classList.add('active');

          const dots = block.querySelectorAll('.carousel-dot');
          dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === autoplayIndex);
            dot.setAttribute('aria-pressed', i === autoplayIndex ? 'true' : 'false');
          });
        }, 4000);
      }, 100);
    });
  }

  // Replace block content with decorated carousel
  block.replaceChildren(wrapper);
}