import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the cards block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const cards = block.querySelectorAll(':scope > div');
  const cardContainer = document.createElement('div');
  cardContainer.className = 'cards-container';

  cards.forEach((card) => {
    const cardWrapper = document.createElement('div');
    cardWrapper.className = 'card';

    const children = card.querySelectorAll(':scope > div');

    // Extract icon/image (first element)
    if (children[0]) {
      const iconDiv = document.createElement('div');
      iconDiv.className = 'card-icon';

      const picture = children[0].querySelector('picture');
      const img = children[0].querySelector('img');

      if (picture) {
        // Re-use existing picture element
        iconDiv.append(picture);
      } else if (img) {
        // Re-use existing image
        iconDiv.append(img);
      } else {
        // Copy any other content (like icon text/emoji)
        iconDiv.append(...children[0].childNodes);
      }

      cardWrapper.append(iconDiv);
    }

    // Extract heading (second element)
    if (children[1]) {
      const headingDiv = document.createElement('div');
      headingDiv.className = 'card-heading';

      const h2 = children[1].querySelector('h1, h2, h3, h4, h5, h6');
      if (h2) {
        headingDiv.append(h2);
      } else {
        const heading = document.createElement('h3');
        heading.textContent = children[1].textContent;
        headingDiv.append(heading);
      }

      cardWrapper.append(headingDiv);
    }

    // Extract description/content (remaining elements)
    if (children[2]) {
      const descriptionDiv = document.createElement('div');
      descriptionDiv.className = 'card-description';

      const paragraphs = children[2].querySelectorAll('p');
      if (paragraphs.length > 0) {
        descriptionDiv.append(...paragraphs);
      } else {
        descriptionDiv.append(...children[2].childNodes);
      }

      cardWrapper.append(descriptionDiv);
    }

    // Extract CTA/link if present (fourth element)
    if (children[3]) {
      const ctaDiv = document.createElement('div');
      ctaDiv.className = 'card-cta';

      const link = children[3].querySelector('a');
      if (link) {
        ctaDiv.append(link);
      } else {
        ctaDiv.append(...children[3].childNodes);
      }

      cardWrapper.append(ctaDiv);
    }

    cardContainer.append(cardWrapper);
  });

  block.replaceChildren(cardContainer);
}