/**
 * decorate the columns block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Wrap all rows in a container for layout control
  const container = document.createElement('div');
  container.className = 'columns-container';

  rows.forEach((row) => {
    const columns = row.querySelectorAll(':scope > div');
    
    // Create a row wrapper
    const rowWrapper = document.createElement('div');
    rowWrapper.className = 'columns-row';

    columns.forEach((column) => {
      const columnWrapper = document.createElement('div');
      columnWrapper.className = 'column';

      // Move all content from the column div into the column wrapper
      while (column.firstChild) {
        columnWrapper.append(column.firstChild);
      }

      rowWrapper.append(columnWrapper);
    });

    container.append(rowWrapper);
  });

  // Replace block content with structured layout
  block.replaceChildren(container);
}