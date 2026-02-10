import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    row.classList.add('card');

    const columns = row.querySelectorAll(':scope > div');
    const cardContent = document.createElement('div');
    cardContent.className = 'card-content';

    columns.forEach((column, index) => {
      const picture = column.querySelector('picture');
      const img = column.querySelector('img');

      if (picture || img) {
        // Card image section
        const cardImage = document.createElement('div');
        cardImage.className = 'card-image';

        if (picture) {
          cardImage.append(picture);
        } else if (img) {
          const optimizedPicture = createOptimizedPicture(
            img.src,
            img.alt || 'Card image',
            false,
            [{ width: '600' }],
          );
          cardImage.append(optimizedPicture);
          img.remove();
        }

        row.insertBefore(cardImage, row.firstChild);
      } else if (index === 0) {
        // First text column contains title
        const heading = column.querySelector('h2, h3, h4');
        if (heading) {
          const title = document.createElement('h3');
          title.className = 'card-title';
          title.textContent = heading.textContent;
          heading.replaceWith(title);
          cardContent.append(title);
        }
      } else {
        // Other text columns contain description and content
        const elements = column.querySelectorAll(':scope > *');
        elements.forEach((el) => {
          cardContent.append(el);
        });
      }
    });

    // Append card content after image
    if (cardContent.children.length > 0) {
      row.append(cardContent);
    }
  });

  // Handle variants
  if (block.classList.contains('compact')) {
    block.classList.add('compact-layout');
  }

  if (block.classList.contains('icon-cards')) {
    block.classList.add('icon-layout');
  }
}