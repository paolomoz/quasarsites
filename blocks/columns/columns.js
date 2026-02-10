/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');
    row.classList.add('columns-row');

    cols.forEach((col, index) => {
      col.classList.add('columns-col');
      col.setAttribute('data-col-index', index);

      // Handle images within columns
      const pictures = col.querySelectorAll('picture');
      pictures.forEach((picture) => {
        const figure = document.createElement('figure');
        picture.replaceWith(figure);
        figure.append(picture);
      });

      // Handle images without picture elements
      const images = col.querySelectorAll('img:not(picture img)');
      images.forEach((img) => {
        const figure = document.createElement('figure');
        img.replaceWith(figure);
        figure.append(img);
      });
    });
  });
}