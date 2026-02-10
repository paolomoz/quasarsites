import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Hero structure: image, headline, subheading, CTA
  if (rows.length > 0) {
    // Extract image from first row if it exists
    const firstRow = rows[0];
    const picture = firstRow.querySelector('picture');

    if (picture) {
      // Optimize the image if it exists
      const img = picture.querySelector('img');
      if (img) {
        const alt = img.getAttribute('alt') || 'Hero image';
        const src = img.src;
        const optimized = createOptimizedPicture(src, alt, true, [
          { width: '1200' },
          { width: '900' },
        ]);
        picture.replaceWith(optimized);
      }
    }

    // Restructure content
    const wrapper = document.createElement('div');
    wrapper.className = 'hero-content';

    // Move all rows into wrapper, preserving their content
    const allContent = Array.from(rows);
    allContent.forEach((row, index) => {
      const content = document.createElement('div');
      content.className = `hero-row hero-row-${index}`;

      // Move children from row to content div
      const children = Array.from(row.children);
      content.append(...children);

      wrapper.append(content);
    });

    block.replaceChildren(wrapper);
  }

  // Apply variant classes for styling
  const isDark = block.classList.contains('dark');
  const isLight = block.classList.contains('light');

  if (isDark) {
    block.classList.add('hero-dark');
  }

  if (isLight) {
    block.classList.add('hero-light');
  }
}