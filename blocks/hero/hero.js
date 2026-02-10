import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Hero structure: [image], [headline], [subheading], [cta]
  if (rows.length >= 1) {
    // Create hero container
    const heroContainer = document.createElement('div');
    heroContainer.className = 'hero-container';

    // Process image (first row)
    if (rows[0]) {
      const imageRow = rows[0];
      const img = imageRow.querySelector('img');

      if (img) {
        const picture = createOptimizedPicture(
          img.src,
          img.alt || 'Hero image',
          true,
          [{ width: '750' }, { width: '1200' }, { width: '2000' }],
        );

        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'hero-image';
        imageWrapper.append(picture);
        heroContainer.append(imageWrapper);
      }
    }

    // Process content (headline, subheading, cta)
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'hero-content';

    // Process headline (second row)
    if (rows[1]) {
      const headlineRow = rows[1];
      const headline = headlineRow.querySelector('h1') || headlineRow.querySelector('h2');

      if (headline) {
        const headlineWrapper = document.createElement('div');
        headlineWrapper.className = 'hero-headline';
        headlineWrapper.append(headline);
        contentWrapper.append(headlineWrapper);
      }
    }

    // Process subheading (third row)
    if (rows[2]) {
      const subheadingRow = rows[2];
      const subheading = subheadingRow.querySelector('p');

      if (subheading) {
        const subheadingWrapper = document.createElement('div');
        subheadingWrapper.className = 'hero-subheading';
        subheadingWrapper.append(subheading);
        contentWrapper.append(subheadingWrapper);
      }
    }

    // Process CTA button (fourth row)
    if (rows[3]) {
      const ctaRow = rows[3];
      const link = ctaRow.querySelector('a');

      if (link) {
        link.className = 'hero-cta button primary';
        const ctaWrapper = document.createElement('div');
        ctaWrapper.className = 'hero-cta-wrapper';
        ctaWrapper.append(link);
        contentWrapper.append(ctaWrapper);
      }
    }

    heroContainer.append(contentWrapper);

    // Replace block content with decorated hero
    block.replaceChildren(heroContainer);

    // Apply variant classes if present
    if (block.classList.contains('dark')) {
      block.classList.add('hero-dark');
    }

    if (block.classList.contains('centered')) {
      block.classList.add('hero-centered');
    }

    if (block.classList.contains('overlay')) {
      block.classList.add('hero-overlay');
    }
  }
}