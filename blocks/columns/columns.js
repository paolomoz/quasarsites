/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const columns = row.querySelectorAll(':scope > div');
    row.classList.add('columns-row');

    columns.forEach((column, index) => {
      column.classList.add('columns-col');
      column.setAttribute('data-column', index + 1);

      // Handle images in columns
      const pictures = column.querySelectorAll('picture');
      pictures.forEach((picture) => {
        const figure = document.createElement('figure');
        picture.replaceWith(figure);
        figure.append(picture);
      });

      // Handle links that wrap images
      const links = column.querySelectorAll('a');
      links.forEach((link) => {
        const picture = link.querySelector('picture');
        if (picture) {
          const figure = link.nextElementSibling;
          if (figure && figure.tagName === 'FIGURE') {
            figure.replaceWith(link);
            link.textContent = '';
            link.append(figure);
          } else if (!link.parentElement.classList.contains('columns-col')) {
            link.replaceWith(picture);
          }
        }
      });
    });
  });

  // Handle column count variants
  if (block.classList.contains('two-cols')) {
    block.style.setProperty('--columns-count', '2');
  } else if (block.classList.contains('three-cols')) {
    block.style.setProperty('--columns-count', '3');
  } else if (block.classList.contains('four-cols')) {
    block.style.setProperty('--columns-count', '4');
  }

  // Handle equal height variant
  if (block.classList.contains('equal-height')) {
    block.classList.add('equal-height-active');
  }
}