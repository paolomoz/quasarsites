import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Structure: [image], [headline], [subheading], [buttons]
  if (rows.length < 2) return;

  const container = document.createElement('div');
  container.className = 'hero-container';

  // Process image (first row)
  const imageRow = rows[0];
  const picture = imageRow.querySelector('picture');
  const img = imageRow.querySelector('img');

  if (picture || img) {
    const heroImage = document.createElement('div');
    heroImage.className = 'hero-image';

    if (picture) {
      heroImage.append(picture);
    } else if (img) {
      const optimizedPicture = createOptimizedPicture(
        img.src,
        img.alt || 'Hero image',
        true,
        [{ width: '1200' }, { width: '900' }, { width: '600' }],
      );
      heroImage.append(optimizedPicture);
    }

    container.append(heroImage);
  }

  // Create content wrapper for text and buttons
  const contentWrapper = document.createElement('div');
  contentWrapper.className = 'hero-content';

  // Process headline (second row)
  if (rows.length > 1) {
    const headlineRow = rows[1];
    const headline = headlineRow.querySelector('h1, h2, p');

    if (headline) {
      const headlineEl = document.createElement('h1');
      headlineEl.className = 'hero-headline';
      headlineEl.textContent = headline.textContent;
      contentWrapper.append(headlineEl);
    }
  }

  // Process subheading (third row)
  if (rows.length > 2) {
    const subheadingRow = rows[2];
    const subheading = subheadingRow.querySelector('p');

    if (subheading) {
      const subheadingEl = document.createElement('p');
      subheadingEl.className = 'hero-subheading';
      subheadingEl.textContent = subheading.textContent;
      contentWrapper.append(subheadingEl);
    }
  }

  // Process buttons (fourth row and beyond)
  if (rows.length > 3) {
    const buttonsWrapper = document.createElement('div');
    buttonsWrapper.className = 'hero-buttons';

    for (let i = 3; i < rows.length; i++) {
      const buttonRow = rows[i];
      const links = buttonRow.querySelectorAll('a');

      links.forEach((link) => {
        const button = document.createElement('a');
        button.href = link.href;
        button.className = 'button';
        button.textContent = link.textContent;

        // Check for button variant (secondary, tertiary, etc.)
        if (link.className) {
          button.classList.add(...link.className.split(' '));
        }

        buttonsWrapper.append(button);
      });
    }

    if (buttonsWrapper.children.length > 0) {
      contentWrapper.append(buttonsWrapper);
    }
  }

  container.append(contentWrapper);
  block.replaceChildren(container);

  // Apply variant classes if present
  if (block.classList.contains('dark')) {
    container.classList.add('dark');
  }

  if (block.classList.contains('centered')) {
    container.classList.add('centered');
  }

  if (block.classList.contains('full-width')) {
    container.classList.add('full-width');
  }
}