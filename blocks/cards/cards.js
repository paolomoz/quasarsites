import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Get all card rows (each row is a card)
  const rows = block.querySelectorAll(':scope > div');

  // Create a container for the cards grid
  const cardsContainer = document.createElement('div');
  cardsContainer.className = 'cards-grid';

  rows.forEach((row) => {
    // Create a card wrapper
    const card = document.createElement('div');
    card.className = 'card';

    // Get all cells in the row
    const cells = row.querySelectorAll(':scope > div');

    cells.forEach((cell, index) => {
      // First cell typically contains image
      if (index === 0) {
        const picture = cell.querySelector('picture');
        const img = cell.querySelector('img');

        if (picture) {
          // Re-use existing picture element
          const figureWrapper = document.createElement('figure');
          figureWrapper.className = 'card-image';
          picture.replaceWith(figureWrapper);
          figureWrapper.append(picture);
          card.append(figureWrapper);
        } else if (img) {
          // Re-use existing image
          const figureWrapper = document.createElement('figure');
          figureWrapper.className = 'card-image';
          img.replaceWith(figureWrapper);
          figureWrapper.append(img);
          card.append(figureWrapper);
        }
      } else {
        // Remaining cells contain text content (title, description, etc.)
        const cardContent = document.createElement('div');
        cardContent.className = 'card-content';

        // Re-use all content elements from the cell
        const elements = cell.querySelectorAll(':scope > *');
        elements.forEach((el) => {
          cardContent.append(el);
        });

        card.append(cardContent);
      }
    });

    cardsContainer.append(card);
  });

  // Replace block content with decorated cards
  block.replaceChildren(cardsContainer);

  // Handle variants
  if (block.classList.contains('compact')) {
    block.classList.add('cards-compact');
  }

  if (block.classList.contains('minimal')) {
    block.classList.add('cards-minimal');
  }

  if (block.classList.contains('featured')) {
    block.classList.add('cards-featured');
  }
}