import { toClassName } from '../../scripts/aem.js';

/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const isStandalone = block.classList.contains('standalone');

  // Get all accordion items (rows)
  const rows = block.querySelectorAll(':scope > div');

  // Create accordion container
  const accordion = document.createElement('div');
  accordion.className = 'accordion-container';

  rows.forEach((row, index) => {
    // Get title and content from the row structure
    const cells = row.querySelectorAll(':scope > div');

    if (cells.length < 1) return;

    // Extract title (first cell)
    const titleCell = cells[0];
    const title = titleCell.textContent.trim();

    // Extract content (remaining cells)
    const contentCells = Array.from(cells).slice(1);

    // Create accordion item
    const item = document.createElement('div');
    item.className = 'accordion-item';

    // Create header button
    const header = document.createElement('button');
    header.className = 'accordion-header';
    header.setAttribute('aria-expanded', 'false');
    header.setAttribute('aria-controls', `accordion-content-${index}`);
    header.setAttribute('type', 'button');

    // Create header text wrapper
    const headerText = document.createElement('span');
    headerText.className = 'accordion-header-text';
    headerText.textContent = title;

    // Create header icon
    const headerIcon = document.createElement('span');
    headerIcon.className = 'accordion-icon';
    headerIcon.setAttribute('aria-hidden', 'true');

    header.append(headerText, headerIcon);

    // Create content panel
    const panel = document.createElement('div');
    panel.id = `accordion-content-${index}`;
    panel.className = 'accordion-panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', `accordion-header-${index}`);
    header.id = `accordion-header-${index}`;

    // Move content cells into panel
    contentCells.forEach((cell) => {
      const content = cell.cloneNode(true);
      panel.append(content);
    });

    // Build item structure
    item.append(header, panel);

    // Handle accordion interaction
    header.addEventListener('click', () => {
      const isExpanded = header.getAttribute('aria-expanded') === 'true';

      // Close other items if not standalone
      if (!isStandalone) {
        accordion.querySelectorAll('.accordion-header').forEach((btn) => {
          if (btn !== header && btn.getAttribute('aria-expanded') === 'true') {
            btn.setAttribute('aria-expanded', 'false');
            const relatedPanel = accordion.querySelector(
              `#${btn.getAttribute('aria-controls')}`,
            );
            if (relatedPanel) {
              relatedPanel.classList.remove('open');
            }
          }
        });
      }

      // Toggle current item
      header.setAttribute('aria-expanded', !isExpanded);
      if (!isExpanded) {
        panel.classList.add('open');
      } else {
        panel.classList.remove('open');
      }
    });

    accordion.append(item);
  });

  // Replace block content with accordion
  block.replaceChildren(accordion);

  // Add keyboard support for all headers
  const headers = block.querySelectorAll('.accordion-header');
  headers.forEach((header, index) => {
    header.addEventListener('keydown', (e) => {
      let targetIndex = index;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        targetIndex = (index + 1) % headers.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        targetIndex = (index - 1 + headers.length) % headers.length;
      } else if (e.key === 'Home') {
        e.preventDefault();
        targetIndex = 0;
      } else if (e.key === 'End') {
        e.preventDefault();
        targetIndex = headers.length - 1;
      }

      if (targetIndex !== index) {
        headers[targetIndex].focus();
      }
    });
  });
}