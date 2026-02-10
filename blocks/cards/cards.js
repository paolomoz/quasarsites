import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const cards = block.querySelectorAll(':scope > div');

  // Check for variant
  const isHorizontal = block.classList.contains('horizontal');

  // Create container for cards
  const container = document.createElement('div');
  container.className = 'cards-container';

  cards.forEach((card) => {
    const cardElement = document.createElement('article');
    cardElement.className = 'card';

    // Extract content from card div
    const children = card.querySelectorAll(':scope > div');

    // Process card content (image, title, description, etc.)
    children.forEach((child, index) => {
      const picture = child.querySelector('picture');
      const img = child.querySelector('img');
      const text = child.textContent.trim();

      if (picture || img) {
        // Handle image - create figure
        const figure = document.createElement('figure');
        figure.className = 'card-image';

        if (picture) {
          figure.append(picture);
        } else if (img) {
          const optimizedPicture = createOptimizedPicture(
            img.src,
            img.alt || 'Card image',
            false,
            [{ width: '400' }, { width: '750' }],
          );
          figure.append(optimizedPicture);
        }

        cardElement.append(figure);
      } else if (text) {
        // Handle text content
        const textDiv = document.createElement('div');
        textDiv.className = 'card-body';

        // First text is typically the title
        if (index === 0 || cardElement.querySelector('.card-title') === null) {
          const title = document.createElement('h3');
          title.className = 'card-title';
          title.textContent = text;
          textDiv.append(title);
        } else {
          // Subsequent text is description
          const description = document.createElement('p');
          description.className = 'card-description';
          description.textContent = text;
          textDiv.append(description);
        }

        // Preserve any links in the content
        const links = child.querySelectorAll('a');
        if (links.length > 0) {
          links.forEach((link) => {
            textDiv.append(link);
          });
        }

        cardElement.append(textDiv);
      }
    });

    container.append(cardElement);
  });

  // Apply horizontal variant if specified
  if (isHorizontal) {
    container.classList.add('horizontal');
  }

  block.replaceChildren(container);
}