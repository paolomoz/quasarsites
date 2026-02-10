import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block element
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Extract content from rows
  let backgroundImage = null;
  let headline = null;
  let supportingText = null;
  let cta = null;

  rows.forEach((row, index) => {
    const cols = row.querySelectorAll(':scope > div');

    cols.forEach((col, colIndex) => {
      const picture = col.querySelector('picture');
      const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
      const paragraph = col.querySelector('p');
      const link = col.querySelector('a');

      // First image is background
      if (picture && !backgroundImage) {
        backgroundImage = picture;
      }

      // First heading is headline
      if (heading && !headline) {
        headline = heading;
      }

      // First paragraph is supporting text
      if (paragraph && !supportingText && !link) {
        supportingText = paragraph;
      }

      // First link becomes CTA button
      if (link && !cta) {
        cta = link;
      }
    });
  });

  // Build hero structure
  const heroContent = document.createElement('div');
  heroContent.className = 'hero-content';

  if (headline) {
    const headlineWrapper = document.createElement('div');
    headlineWrapper.className = 'hero-headline';
    headlineWrapper.append(headline);
    heroContent.append(headlineWrapper);
  }

  if (supportingText) {
    const textWrapper = document.createElement('div');
    textWrapper.className = 'hero-text';
    textWrapper.append(supportingText);
    heroContent.append(textWrapper);
  }

  if (cta) {
    const ctaWrapper = document.createElement('div');
    ctaWrapper.className = 'hero-cta';
    cta.classList.add('button');
    ctaWrapper.append(cta);
    heroContent.append(ctaWrapper);
  }

  // Build background
  if (backgroundImage) {
    const bg = document.createElement('div');
    bg.className = 'hero-background';
    bg.append(backgroundImage);
    block.append(bg);
  }

  block.append(heroContent);

  // Check for variants
  if (block.classList.contains('dark')) {
    block.classList.add('dark');
  }

  if (block.classList.contains('centered')) {
    block.classList.add('centered');
  }
}