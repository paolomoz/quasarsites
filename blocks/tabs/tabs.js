/**
 * decorate the tabs block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  
  if (rows.length === 0) return;

  // Create tabs container
  const tabsContainer = document.createElement('div');
  tabsContainer.className = 'tabs-container';

  // Create tab buttons container
  const tabButtons = document.createElement('div');
  tabButtons.className = 'tabs-buttons';

  // Create tab content container
  const tabContents = document.createElement('div');
  tabContents.className = 'tabs-content';

  let firstButton = null;

  // Process each row as a tab
  rows.forEach((row, index) => {
    // Extract tab label and content
    const cells = row.querySelectorAll(':scope > div');
    
    if (cells.length < 1) return;

    // First cell is the tab label
    const labelCell = cells[0];
    const tabLabel = labelCell.textContent.trim() || `Tab ${index + 1}`;
    const tabId = `tab-${index}`;

    // Create tab button
    const button = document.createElement('button');
    button.className = 'tab-button';
    button.setAttribute('data-tab', tabId);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('aria-controls', `${tabId}-panel`);
    button.textContent = tabLabel;

    if (index === 0) {
      button.classList.add('active');
      firstButton = button;
    }

    button.addEventListener('click', () => {
      handleTabClick(button, tabsContainer);
    });

    tabButtons.append(button);

    // Create tab content panel
    const panel = document.createElement('div');
    panel.className = 'tab-panel';
    panel.id = `${tabId}-panel`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    panel.hidden = index !== 0;

    // Add content cells (skip the first one which is the label)
    if (cells.length > 1) {
      for (let i = 1; i < cells.length; i++) {
        panel.append(cells[i]);
      }
    } else {
      // If only one cell, use it as content
      panel.append(labelCell.cloneNode(true));
    }

    tabContents.append(panel);
  });

  // Build final structure
  tabsContainer.append(tabButtons);
  tabsContainer.append(tabContents);
  block.replaceChildren(tabsContainer);
}

/**
 * Handle tab button click
 * @param {Element} button the clicked button
 * @param {Element} container the tabs container
 */
function handleTabClick(button, container) {
  const tabId = button.getAttribute('data-tab');
  const panel = container.querySelector(`#${tabId}-panel`);

  if (!panel) return;

  // Deactivate all buttons and hide all panels
  const allButtons = container.querySelectorAll('.tab-button');
  const allPanels = container.querySelectorAll('.tab-panel');

  allButtons.forEach((btn) => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });

  allPanels.forEach((pnl) => {
    pnl.hidden = true;
  });

  // Activate clicked button and show its panel
  button.classList.add('active');
  button.setAttribute('aria-selected', 'true');
  panel.hidden = false;
}