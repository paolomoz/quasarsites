/**
 * decorate the tabs block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  
  if (rows.length === 0) return;

  // Create tab navigation container
  const tabNav = document.createElement('div');
  tabNav.className = 'tabs-nav';
  
  // Create tab content container
  const tabContent = document.createElement('div');
  tabContent.className = 'tabs-content';
  
  const tabs = [];
  
  // Process each row as a tab
  rows.forEach((row, index) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length === 0) return;
    
    // First cell is the tab label
    const labelCell = cells[0];
    const label = labelCell.textContent.trim();
    
    // Create tab button
    const tabBtn = document.createElement('button');
    tabBtn.className = 'tabs-btn';
    if (index === 0) tabBtn.classList.add('active');
    tabBtn.setAttribute('data-tab', `tab-${index}`);
    tabBtn.textContent = label;
    tabNav.append(tabBtn);
    
    // Create tab panel
    const tabPanel = document.createElement('div');
    tabPanel.className = 'tabs-panel';
    if (index === 0) tabPanel.classList.add('active');
    tabPanel.setAttribute('id', `tab-${index}`);
    
    // Add remaining cells to tab panel
    if (cells.length > 1) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'tabs-panel-content';
      for (let i = 1; i < cells.length; i += 1) {
        const cell = cells[i];
        const content = cell.cloneNode(true);
        contentWrapper.append(...content.childNodes);
      }
      tabPanel.append(contentWrapper);
    }
    
    tabContent.append(tabPanel);
    
    tabs.push({
      btn: tabBtn,
      panel: tabPanel,
    });
  });
  
  // Replace block content
  block.replaceChildren(tabNav, tabContent);
  
  // Add click event listeners
  const tabBtns = tabNav.querySelectorAll('.tabs-btn');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');
      
      // Remove active class from all buttons and panels
      tabBtns.forEach((b) => b.classList.remove('active'));
      tabContent.querySelectorAll('.tabs-panel').forEach((panel) => {
        panel.classList.remove('active');
      });
      
      // Add active class to clicked button and corresponding panel
      btn.classList.add('active');
      const activePanel = tabContent.querySelector(`#${tabId}`);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
  
  // Handle keyboard navigation
  tabBtns.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      let nextBtn;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        nextBtn = tabBtns[index + 1] || tabBtns[0];
        nextBtn.focus();
        nextBtn.click();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        nextBtn = tabBtns[index - 1] || tabBtns[tabBtns.length - 1];
        nextBtn.focus();
        nextBtn.click();
      }
    });
  });
}