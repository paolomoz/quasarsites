/**
 * decorate the quote block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // Create a figure element for the quote structure
  const figure = document.createElement('figure');
  figure.className = 'quote-figure';

  // Process each row
  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');

    cells.forEach((cell, index) => {
      const picture = cell.querySelector('picture');
      const text = cell.querySelector('p');
      const strong = cell.querySelector('strong');

      // If cell contains an image, add it to figure
      if (picture) {
        figure.append(picture);
      }

      // If cell contains text (quote or attribution)
      if (text) {
        // Check if this is the quote text (usually first text element)
        if (index === 0 || text.textContent.toLowerCase().startsWith('"')) {
          const blockquote = document.createElement('blockquote');
          blockquote.className = 'quote-text';
          blockquote.append(text);
          figure.append(blockquote);
        } else {
          // This is attribution
          const figcaption = document.createElement('figcaption');
          figcaption.className = 'quote-attribution';

          // Move all content from cell to figcaption
          const cellChildren = Array.from(cell.children);
          cellChildren.forEach((child) => {
            figcaption.append(child);
          });

          figure.append(figcaption);
        }
      }

      // If cell contains strong tag directly, treat as attribution
      if (strong && !text) {
        const figcaption = document.createElement('figcaption');
        figcaption.className = 'quote-attribution';
        figcaption.append(strong);
        figure.append(figcaption);
      }
    });

    // Remove the original row
    row.remove();
  });

  // Replace block content with figure
  block.replaceChildren(figure);

  // Handle variants
  if (block.classList.contains('dark')) {
    figure.classList.add('quote-dark');
  }

  if (block.classList.contains('centered')) {
    figure.classList.add('quote-centered');
  }

  if (block.classList.contains('large')) {
    figure.classList.add('quote-large');
  }
}