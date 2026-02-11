/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    
    if (cells.length >= 1) {
      const titleCell = cells[0];
      const contentCell = cells[1];

      // Create accordion item wrapper
      const item = document.createElement('div');
      item.className = 'accordion-item';

      // Create button for title
      const button = document.createElement('button');
      button.className = 'accordion-button';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', `accordion-panel-${Math.random().toString(36).substr(2, 9)}`);
      
      // Move title content into button
      const titleContent = titleCell.innerHTML;
      button.innerHTML = titleContent;

      // Create collapsible panel
      const panel = document.createElement('div');
      panel.className = 'accordion-panel';
      panel.setAttribute('hidden', '');
      panel.id = button.getAttribute('aria-controls');

      // Move content into panel
      if (contentCell) {
        const panelContent = document.createElement('div');
        panelContent.className = 'accordion-panel-content';
        panelContent.innerHTML = contentCell.innerHTML;
        panel.append(panelContent);
      }

      // Add click handler to toggle accordion
      button.addEventListener('click', () => {
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        button.setAttribute('aria-expanded', !isExpanded);
        panel.toggleAttribute('hidden');
      });

      // Build the item
      item.append(button, panel);
      row.replaceWith(item);
    }
  });
}