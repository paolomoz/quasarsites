/**
 * decorate the quote block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');

    if (cells.length === 0) return;

    // Create blockquote for semantic HTML
    const blockquote = document.createElement('blockquote');
    blockquote.className = 'quote-text';

    // First cell is the quote text
    const textCell = cells[0];
    const textContent = textCell.querySelector('p');

    if (textContent) {
      blockquote.append(textContent);
    }

    // Second cell is attribution (author, title, etc.) if it exists
    let attribution;
    if (cells.length > 1) {
      const attributionCell = cells[1];
      attribution = document.createElement('footer');
      attribution.className = 'quote-attribution';

      // Get all children from attribution cell and append them
      const children = Array.from(attributionCell.children);
      attribution.append(...children);
    }

    // Handle optional image/avatar in third cell
    let avatar;
    if (cells.length > 2) {
      const avatarCell = cells[2];
      const picture = avatarCell.querySelector('picture');

      if (picture) {
        avatar = document.createElement('figure');
        avatar.className = 'quote-avatar';
        avatar.append(picture);
      }
    }

    // Reconstruct the block with semantic structure
    const figure = document.createElement('figure');
    figure.className = 'quote-figure';

    figure.append(blockquote);

    if (avatar) {
      figure.append(avatar);
    }

    if (attribution) {
      figure.append(attribution);
    }

    row.replaceWith(figure);
  });

  // Handle variants
  if (block.classList.contains('dark')) {
    block.classList.add('quote-dark');
  }

  if (block.classList.contains('accent')) {
    block.classList.add('quote-accent');
  }
}