/**
 * decorate the accordion block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const items = block.querySelectorAll(':scope > div');

  // Create accordion container
  const accordion = document.createElement('div');
  accordion.className = 'accordion-container';

  items.forEach((item, index) => {
    const children = item.querySelectorAll(':scope > div');

    if (children.length >= 2) {
      // First child is the title, rest is content
      const titleDiv = children[0];
      const contentDivs = Array.from(children).slice(1);

      // Create accordion item
      const accordionItem = document.createElement('div');
      accordionItem.className = 'accordion-item';

      // Create header button
      const header = document.createElement('button');
      header.className = 'accordion-header';
      header.setAttribute('aria-expanded', 'false');
      header.setAttribute('aria-controls', `accordion-panel-${index}`);
      header.id = `accordion-trigger-${index}`;

      // Move title content into header
      const titleContent = titleDiv.querySelector('p') || titleDiv.querySelector('h3') || titleDiv.querySelector('h2');
      if (titleContent) {
        header.append(...titleContent.childNodes);
      } else {
        header.textContent = titleDiv.textContent;
      }

      // Create panel
      const panel = document.createElement('div');
      panel.className = 'accordion-panel';
      panel.id = `accordion-panel-${index}`;
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', `accordion-trigger-${index}`);
      panel.hidden = true;

      // Move content into panel
      contentDivs.forEach((contentDiv) => {
        const contentElements = contentDiv.querySelectorAll(':scope > *');
        if (contentElements.length > 0) {
          panel.append(...contentElements);
        } else if (contentDiv.textContent.trim()) {
          panel.append(contentDiv);
        }
      });

      // Add click handler to header
      header.addEventListener('click', () => {
        const isExpanded = header.getAttribute('aria-expanded') === 'true';
        header.setAttribute('aria-expanded', !isExpanded);
        panel.hidden = isExpanded;
      });

      accordionItem.append(header, panel);
      accordion.append(accordionItem);
    }
  });

  block.replaceChildren(accordion);

  // Handle 'open' variant - expand first item by default
  if (block.classList.contains('open')) {
    const firstHeader = block.querySelector('.accordion-header');
    const firstPanel = block.querySelector('.accordion-panel');
    if (firstHeader && firstPanel) {
      firstHeader.setAttribute('aria-expanded', 'true');
      firstPanel.hidden = false;
    }
  }

  // Handle 'all-open' variant - expand all items
  if (block.classList.contains('all-open')) {
    block.querySelectorAll('.accordion-header').forEach((header) => {
      header.setAttribute('aria-expanded', 'true');
    });
    block.querySelectorAll('.accordion-panel').forEach((panel) => {
      panel.hidden = false;
    });
  }
}