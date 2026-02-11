/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Determine number of columns from the number of child divs in first row
  let columnCount = 0;
  if (rows.length > 0) {
    columnCount = rows[0].children.length;
  }

  // Apply column count class for CSS layout control
  if (columnCount > 0) {
    block.classList.add(`columns-${columnCount}`);
  }

  // Process each row
  rows.forEach((row) => {
    row.classList.add('columns-row');

    // Process each column in the row
    Array.from(row.children).forEach((column, index) => {
      column.classList.add('columns-col');

      // Wrap images in figure elements for semantic markup
      const pictures = column.querySelectorAll('picture');
      pictures.forEach((picture) => {
        const figure = document.createElement('figure');
        picture.replaceWith(figure);
        figure.append(picture);
      });

      // Handle standalone images without picture element
      const images = column.querySelectorAll('img:not(picture img)');
      images.forEach((img) => {
        const figure = document.createElement('figure');
        img.replaceWith(figure);
        figure.append(img);
      });
    });
  });
}