/**
 * decorate the quote block
 * @param {Element} block the block element
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // Create blockquote element
  const blockquote = document.createElement('blockquote');

  // Process rows
  rows.forEach((row, index) => {
    const cells = row.querySelectorAll(':scope > div');

    if (cells.length === 0) return;

    if (index === 0) {
      // First row: quote text
      const textCell = cells[0];
      const paragraph = textCell.querySelector('p');

      if (paragraph) {
        const quoteText = document.createElement('p');
        quoteText.className = 'quote-text';
        quoteText.textContent = paragraph.textContent;
        blockquote.append(quoteText);
      }
    } else if (index === 1) {
      // Second row: attribution (author and optional source)
      const authorCell = cells[0];
      const author = authorCell.querySelector('p');

      if (author) {
        const footer = document.createElement('footer');
        footer.className = 'quote-footer';

        const cite = document.createElement('cite');
        cite.className = 'quote-author';
        cite.textContent = author.textContent;
        footer.append(cite);

        // Optional source in second cell
        if (cells[1]) {
          const sourceCell = cells[1];
          const source = sourceCell.querySelector('p');

          if (source) {
            const sourceSpan = document.createElement('span');
            sourceSpan.className = 'quote-source';
            sourceSpan.textContent = source.textContent;
            footer.append(' — ', sourceSpan);
          }
        }

        blockquote.append(footer);
      }
    }
  });

  block.replaceChildren(blockquote);
}