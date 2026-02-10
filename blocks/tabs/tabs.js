/**
 * decorate the tabs block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const tabs = block.querySelectorAll(':scope > div');
  
  if (tabs.length === 0) return;

  // Create container for tab buttons
  const tabButtonsContainer = document.createElement('div');
  tabButtonsContainer.className = 'tabs-buttons';

  // Create container for tab panels
  const tabPanelsContainer = document.createElement('div');
  tabPanelsContainer.className = 'tabs-panels';

  // Process each tab
  tabs.forEach((tab, index) => {
    const tabContent = tab.querySelector('div');
    if (!tabContent) return;

    // Extract tab title from first heading or first element
    const heading = tabContent.querySelector('h1, h2, h3, h4, h5, h6');
    const tabTitle = heading
      ? heading.textContent
      : tabContent.textContent.split('\n')[0].substring(0, 50);

    // Create tab button
    const button = document.createElement('button');
    button.className = 'tabs-button';
    if (index === 0) button.classList.add('active');
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `tab-panel-${index}`);
    button.textContent = tabTitle;

    // Create tab panel
    const panel = document.createElement('div');
    panel.className = 'tabs-panel';
    if (index === 0) panel.classList.add('active');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('id', `tab-panel-${index}`);
    panel.setAttribute('aria-labelledby', `tabs-button-${index}`);

    // Move content into panel (re-use existing elements)
    const children = Array.from(tabContent.children);
    panel.append(...children);

    button.id = `tabs-button-${index}`;

    // Add click handler
    button.addEventListener('click', () => {
      // Remove active state from all buttons and panels
      tabButtonsContainer.querySelectorAll('.tabs-button').forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      tabPanelsContainer.querySelectorAll('.tabs-panel').forEach((p) => {
        p.classList.remove('active');
      });

      // Add active state to clicked button and corresponding panel
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');
      panel.classList.add('active');
    });

    // Add keyboard navigation
    button.addEventListener('keydown', (e) => {
      const buttons = Array.from(tabButtonsContainer.querySelectorAll('.tabs-button'));
      const currentIndex = buttons.indexOf(button);

      let targetIndex;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        targetIndex = (currentIndex + 1) % buttons.length;
        buttons[targetIndex].focus();
        buttons[targetIndex].click();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        targetIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        buttons[targetIndex].focus();
        buttons[targetIndex].click();
      } else if (e.key === 'Home') {
        e.preventDefault();
        buttons[0].focus();
        buttons[0].click();
      } else if (e.key === 'End') {
        e.preventDefault();
        buttons[buttons.length - 1].focus();
        buttons[buttons.length - 1].click();
      }
    });

    tabButtonsContainer.append(button);
    tabPanelsContainer.append(panel);
  });

  // Clear block and add new structure
  block.replaceChildren(tabButtonsContainer, tabPanelsContainer);

  // Set role for accessibility
  block.setAttribute('role', 'tablist');
}