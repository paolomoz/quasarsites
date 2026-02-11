import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Get all rows from the block
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // Extract content from rows
  let image = null;
  let headline = null;
  let description = null;
  let cta = null;

  rows.forEach((row) => {
    const firstChild = row.querySelector('picture, img');
    const textContent = row.querySelector('h1, h2, h3, p, a');

    // Image row - contains picture or img element
    if (firstChild && (firstChild.tagName === 'PICTURE' || firstChild.tagName === 'IMG')) {
      image = firstChild;
    }
    // Headline row - h1, h2, or h3
    else if (textContent && ['H1', 'H2', 'H3'].includes(textContent.tagName)) {
      headline = textContent;
    }
    // CTA row - link element
    else if (textContent && textContent.tagName === 'A') {
      cta = textContent;
    }
    // Description row - paragraph or other text
    else if (textContent && textContent.tagName === 'P') {
      description = textContent;
    }
  });

  // Build hero structure
  const heroContainer = document.createElement('div');
  heroContainer.className = 'hero-container';

  // Process image if present
  if (image) {
    const imageWrapper = document.createElement('div');
    imageWrapper.className = 'hero-image';

    // If it's an img, wrap it in an optimized picture
    if (image.tagName === 'IMG') {
      const optimizedPicture = createOptimizedPicture(
        image.src,
        image.alt || 'Hero image',
        true,
        [{ width: '1200' }, { width: '750' }, { width: '600' }],
      );
      imageWrapper.append(optimizedPicture);
    } else {
      // Already a picture element
      imageWrapper.append(image);
    }

    heroContainer.append(imageWrapper);
  }

  // Create content wrapper
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'hero-content';

  // Add headline
  if (headline) {
    const headlineWrapper = document.createElement('div');
    headlineWrapper.className = 'hero-headline';
    headlineWrapper.append(headline);
    contentWrapper.append(headlineWrapper);
  }

  // Add description
  if (description) {
    const descriptionWrapper = document.createElement('div');
    descriptionWrapper.className = 'hero-description';
    descriptionWrapper.append(description);
    contentWrapper.append(descriptionWrapper);
  }

  // Add CTA button
  if (cta) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'hero-cta';
    cta.className = 'button primary';
    ctaWrapper.append(cta);
    contentWrapper.append(ctaWrapper);
  }

  if (contentWrapper.children.length > 0) {
    heroContainer.append(contentWrapper);
  }

  // Replace block content with structured hero
  block.replaceChildren(heroContainer);
}