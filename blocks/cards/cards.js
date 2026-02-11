import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const cards = block.querySelectorAll(':scope > div');
  const ul = document.createElement('ul');

  cards.forEach((card) => {
    const li = document.createElement('li');
    const children = Array.from(card.children);

    // Extract image if present
    const picture = card.querySelector('picture');
    if (picture) {
      li.append(picture);
    }

    // Process remaining content (heading, description, etc.)
    const content = document.createElement('div');
    content.className = 'card-content';

    children.forEach((child) => {
      if (child !== picture && child.tagName !== 'BR') {
        content.append(child);
      }
    });

    if (content.children.length > 0) {
      li.append(content);
    }

    ul.append(li);
  });

  block.replaceChildren(ul);
}