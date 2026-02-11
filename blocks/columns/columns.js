/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const cols = [...block.querySelectorAll(':scope > div')];
  const colCount = cols.length;

  if (colCount === 0) return;

  // Set CSS custom property for column count
  block.style.setProperty('--column-count', colCount);

  // Process each column
  cols.forEach((col, index) => {
    col.classList.add('column');
    col.style.setProperty('--column-index', index);

    // Process images within the column
    const images = col.querySelectorAll('picture, img');
    images.forEach((img) => {
      const picture = img.tagName === 'PICTURE' ? img : img.closest('picture');
      if (picture) {
        const figure = document.createElement('figure');
        picture.replaceWith(figure);
        figure.append(picture);
      }
    });

    // Wrap content in a column wrapper for better layout control
    const wrapper = document.createElement('div');
    wrapper.className = 'column-content';
    const children = [...col.children];
    wrapper.append(...children);
    col.append(wrapper);
  });

  // Check for variant classes
  const isEqualHeight = block.classList.contains('equal-height');
  const isCompact = block.classList.contains('compact');
  const isInset = block.classList.contains('inset');

  if (isEqualHeight) {
    block.classList.add('equal-height-columns');
  }

  if (isCompact) {
    block.classList.add('compact-columns');
  }

  if (isInset) {
    block.classList.add('inset-columns');
  }
}