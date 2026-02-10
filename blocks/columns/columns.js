/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    row.classList.add('columns-row');

    // Set column count variant class
    if (cols.length === 2) {
      row.classList.add('two-columns');
    } else if (cols.length === 3) {
      row.classList.add('three-columns');
    } else if (cols.length === 4) {
      row.classList.add('four-columns');
    }

    // Decorate individual columns
    cols.forEach((col, index) => {
      col.classList.add('column');

      // Process images in columns - wrap in figure
      const pictures = col.querySelectorAll('picture');
      pictures.forEach((picture) => {
        const figure = document.createElement('figure');
        picture.replaceWith(figure);
        figure.append(picture);
      });

      // Process images without picture element
      const images = col.querySelectorAll('img:not(picture img)');
      images.forEach((img) => {
        const figure = document.createElement('figure');
        img.replaceWith(figure);
        figure.append(img);
      });
    });
  });

  // Check for layout variant
  if (block.classList.contains('equal-height')) {
    block.style.display = 'flex';
    block.style.flexDirection = 'column';
    const allRows = block.querySelectorAll('.columns-row');
    allRows.forEach((row) => {
      row.style.display = 'flex';
      row.style.alignItems = 'stretch';
    });
  }
}