/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length < 2) return;

    const titleCell = cells[0];
    const contentCell = cells[1];

    // Create accordion item container
    const item = document.createElement('div');
    item.className = 'accordion-item';

    // Create button for accordion header
    const button = document.createElement('button');
    button.className = 'accordion-button';
    button.setAttribute('aria-expanded', 'false');
    button.type = 'button';

    // Extract title text from cell
    const titleContent = titleCell.textContent.trim();
    button.textContent = titleContent;

    // Create content container
    const content = document.createElement('div');
    content.className = 'accordion-content';
    content.setAttribute('aria-hidden', 'true');

    // Move content cell children into accordion content
    const contentChildren = Array.from(contentCell.children);
    content.append(...contentChildren);

    // Assemble accordion item
    item.append(button, content);

    // Add click handler
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !isExpanded);
      content.setAttribute('aria-hidden', isExpanded);

      // Close other items if not in multi-open variant
      if (!block.classList.contains('multi-open')) {
        const otherButtons = block.querySelectorAll('.accordion-button');
        otherButtons.forEach((btn) => {
          if (btn !== button && btn.getAttribute('aria-expanded') === 'true') {
            btn.setAttribute('aria-expanded', 'false');
            btn.nextElementSibling.setAttribute('aria-hidden', 'true');
          }
        });
      }
    });

    // Replace row with accordion item
    row.replaceWith(item);
  });

  // Optional: expand first item by default if not in lazy-load variant
  if (!block.classList.contains('lazy-load')) {
    const firstButton = block.querySelector('.accordion-button');
    if (firstButton) {
      firstButton.setAttribute('aria-expanded', 'true');
      firstButton.nextElementSibling.setAttribute('aria-hidden', 'false');
    }
  }
}