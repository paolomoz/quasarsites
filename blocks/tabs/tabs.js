/**
 * decorate the tabs block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  const tabContainer = document.createElement('div');
  tabContainer.className = 'tabs-container';

  const tabList = document.createElement('ul');
  tabList.className = 'tabs-list';
  tabList.setAttribute('role', 'tablist');

  const tabPanels = document.createElement('div');
  tabPanels.className = 'tabs-panels';

  let activeIndex = 0;

  rows.forEach((row, index) => {
    const cells = row.querySelectorAll(':scope > div');

    if (cells.length === 0) return;

    // Extract tab label from first cell
    const labelCell = cells[0];
    const labelText = labelCell.textContent.trim();
    const tabId = `tab-${index}`;
    const panelId = `panel-${index}`;

    // Create tab button
    const tabItem = document.createElement('li');
    tabItem.className = 'tabs-item';
    const tabButton = document.createElement('button');
    tabButton.className = 'tabs-trigger';
    tabButton.setAttribute('role', 'tab');
    tabButton.setAttribute('aria-selected', index === activeIndex ? 'true' : 'false');
    tabButton.setAttribute('aria-controls', panelId);
    tabButton.id = tabId;
    tabButton.textContent = labelText;

    tabButton.addEventListener('click', () => {
      // Deactivate all tabs and panels
      block.querySelectorAll('.tabs-trigger').forEach((btn) => {
        btn.setAttribute('aria-selected', 'false');
      });
      block.querySelectorAll('.tabs-panel').forEach((panel) => {
        panel.classList.remove('active');
      });

      // Activate clicked tab and corresponding panel
      tabButton.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(panelId);
      if (panel) {
        panel.classList.add('active');
      }
    });

    tabItem.append(tabButton);
    tabList.append(tabItem);

    // Create tab panel
    const panel = document.createElement('div');
    panel.className = `tabs-panel${index === activeIndex ? ' active' : ''}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    panel.id = panelId;

    // Add remaining cells (content) to panel
    if (cells.length > 1) {
      for (let i = 1; i < cells.length; i += 1) {
        const contentDiv = document.createElement('div');
        contentDiv.className = 'tabs-content';
        // Move the cell contents to the content div
        contentDiv.append(...cells[i].childNodes);
        panel.append(contentDiv);
      }
    }

    tabPanels.append(panel);
  });

  tabContainer.append(tabList);
  tabContainer.append(tabPanels);
  block.replaceChildren(tabContainer);
}