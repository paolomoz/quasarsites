/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  const accordion = document.createElement('div');
  accordion.className = 'accordion-container';

  rows.forEach((row, index) => {
    const cells = row.querySelectorAll(':scope > div');

    // Extract title from first cell
    const titleCell = cells[0];
    const titleElement = titleCell.querySelector('h1, h2, h3, h4, h5, h6, p');
    const title = titleElement ? titleElement.textContent.trim() : `Section ${index + 1}`;

    // Extract content from remaining cells
    const contentCells = Array.from(cells).slice(1);

    // Create accordion item
    const item = document.createElement('div');
    item.className = 'accordion-item';

    // Create header/button
    const header = document.createElement('button');
    header.className = 'accordion-header';
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('aria-controls', `accordion-content-${index}`);
    header.setAttribute('id', `accordion-button-${index}`);

    const headerText = document.createElement('span');
    headerText.className = 'accordion-title';
    headerText.textContent = title;
    header.append(headerText);

    const toggle = document.createElement('span');
    toggle.className = 'accordion-toggle';
    toggle.setAttribute('aria-hidden', 'true');
    header.append(toggle);

    // Create content panel
    const panel = document.createElement('div');
    panel.className = 'accordion-content';
    panel.setAttribute('id', `accordion-content-${index}`);
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', `accordion-button-${index}`);
    panel.setAttribute('hidden', '');

    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'accordion-content-inner';

    // Move content cells into wrapper
    contentCells.forEach((cell) => {
      const elements = cell.querySelectorAll(':scope > *');
      elements.forEach((el) => {
        contentWrapper.append(el);
      });
    });

    panel.append(contentWrapper);

    // Add click handler
    header.addEventListener('click', () => {
      const isExpanded = header.getAttribute('aria-expanded') === 'true';
      const allItems = accordion.querySelectorAll('.accordion-item');

      allItems.forEach((otherItem) => {
        const otherHeader = otherItem.querySelector('.accordion-header');
        const otherPanel = otherItem.querySelector('.accordion-content');
        otherHeader.setAttribute('aria-expanded', 'false');
        otherPanel.setAttribute('hidden', '');
      });

      if (!isExpanded) {
        header.setAttribute('aria-expanded', 'true');
        panel.removeAttribute('hidden');
      }
    });

    item.append(header, panel);
    accordion.append(item);
  });

  block.replaceChildren(accordion);
}