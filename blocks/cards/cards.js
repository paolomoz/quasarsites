import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  const cardGrid = document.createElement('div');
  cardGrid.className = 'cards-grid';

  rows.forEach((row) => {
    const card = document.createElement('div');
    card.className = 'card';

    const cols = row.querySelectorAll(':scope > div');

    // First column: image
    if (cols[0]) {
      const imageCol = cols[0];
      const img = imageCol.querySelector('img');

      if (img) {
        const picture = createOptimizedPicture(
          img.src,
          img.alt || 'Card image',
          false,
          [{ width: '400' }, { width: '750' }],
        );
        const cardImage = document.createElement('div');
        cardImage.className = 'card-image';
        cardImage.append(picture);
        card.append(cardImage);
      }
    }

    // Second column: content (title, description, metadata)
    if (cols[1]) {
      const contentCol = cols[1];
      const cardContent = document.createElement('div');
      cardContent.className = 'card-content';

      const children = Array.from(contentCol.children);
      children.forEach((child) => {
        cardContent.append(child);
      });

      card.append(cardContent);
    }

    cardGrid.append(card);
  });

  block.replaceChildren(cardGrid);
}