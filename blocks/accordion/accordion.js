/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const items = block.querySelectorAll(':scope > div');

  items.forEach((item, index) => {
    const children = Array.from(item.children);

    if (children.length < 2) return;

    // First child is the title/heading
    const titleElement = children[0];
    const title = titleElement.textContent.trim();

    // Remaining children are the content
    const content = children.slice(1);

    // Create button for accordion header
    const button = document.createElement('button');
    button.className = 'accordion-button';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `accordion-panel-${index}`);
    button.setAttribute('id', `accordion-header-${index}`);
    button.textContent = title;

    // Create content panel
    const panel = document.createElement('div');
    panel.className = 'accordion-panel';
    panel.setAttribute('id', `accordion-panel-${index}`);
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', `accordion-header-${index}`);
    panel.hidden = true;

    // Move content into panel
    panel.append(...content);

    // Create header container
    const header = document.createElement('div');
    header.className = 'accordion-header';
    header.append(button);

    // Replace item with structured accordion item
    item.className = 'accordion-item';
    item.replaceChildren(header, panel);

    // Add click handler to button
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !isExpanded);
      panel.hidden = isExpanded;
    });
  });
}