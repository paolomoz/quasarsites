/**
 * decorate the block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Get all rows within the block
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    // Add wrapper class to each row for styling
    row.classList.add('cta-row');

    // Get all cells within the row
    const cells = row.querySelectorAll(':scope > div');

    cells.forEach((cell, index) => {
      // Identify content type and add appropriate class
      const hasImage = cell.querySelector('picture, img');
      const hasLink = cell.querySelector('a');

      if (hasImage) {
        cell.classList.add('cta-image');
        // Wrap image in figure for semantic HTML
        const picture = cell.querySelector('picture, img');
        if (picture && picture.parentElement !== cell) {
          const figure = document.createElement('figure');
          picture.replaceWith(figure);
          figure.append(picture);
        }
      } else if (hasLink) {
        cell.classList.add('cta-content');
        // Ensure link has button styling class
        const link = cell.querySelector('a');
        if (link) {
          link.classList.add('cta-button');
        }
      } else {
        cell.classList.add('cta-content');
      }
    });
  });

  // Handle variants
  if (block.classList.contains('dark')) {
    block.classList.add('cta-dark');
  }

  if (block.classList.contains('light')) {
    block.classList.add('cta-light');
  }

  if (block.classList.contains('centered')) {
    block.classList.add('cta-centered');
  }
}