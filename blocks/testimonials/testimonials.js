import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the testimonials block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  const container = document.createElement('div');
  container.className = 'testimonials-container';

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    if (cols.length < 3) return; // Need at least photo, name, quote

    const testimonial = document.createElement('article');
    testimonial.className = 'testimonial-card';

    // Extract and process photo
    const photoCol = cols[0];
    const img = photoCol.querySelector('img');
    if (img) {
      const picture = createOptimizedPicture(img.src, img.alt || 'Runner testimonial', false, [
        { width: '400' },
        { width: '200' },
      ]);
      const photoWrapper = document.createElement('div');
      photoWrapper.className = 'testimonial-photo';
      photoWrapper.append(picture);
      testimonial.append(photoWrapper);
    }

    // Extract name
    const nameCol = cols[1];
    const nameText = nameCol.textContent.trim();
    if (nameText) {
      const nameElement = document.createElement('h3');
      nameElement.className = 'testimonial-name';
      nameElement.textContent = nameText;
      testimonial.append(nameElement);
    }

    // Extract quote
    const quoteCol = cols[2];
    const quoteText = quoteCol.textContent.trim();
    if (quoteText) {
      const blockquote = document.createElement('blockquote');
      blockquote.className = 'testimonial-quote';
      blockquote.textContent = quoteText;
      testimonial.append(blockquote);
    }

    // Add optional role/title if present
    if (cols.length > 3) {
      const roleCol = cols[3];
      const roleText = roleCol.textContent.trim();
      if (roleText) {
        const roleElement = document.createElement('p');
        roleElement.className = 'testimonial-role';
        roleElement.textContent = roleText;
        testimonial.append(roleElement);
      }
    }

    container.append(testimonial);
  });

  // Handle variants
  if (block.classList.contains('carousel')) {
    container.classList.add('carousel-layout');
  }

  if (block.classList.contains('featured')) {
    container.classList.add('featured-layout');
  }

  block.replaceChildren(container);
}