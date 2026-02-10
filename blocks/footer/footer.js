/**
 * decorate the footer block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Check for dark variant
  const isDark = block.classList.contains('dark');
  if (isDark) {
    block.classList.add('footer-dark');
  }

  // Check for minimal variant
  const isMinimal = block.classList.contains('minimal');
  if (isMinimal) {
    block.classList.add('footer-minimal');
  }

  // Process footer sections
  rows.forEach((row) => {
    // Get columns in this row
    const columns = row.querySelectorAll(':scope > div');

    if (columns.length > 0) {
      // Create footer section structure
      row.classList.add('footer-section');

      columns.forEach((column, index) => {
        column.classList.add('footer-column');

        // Process links in column
        const links = column.querySelectorAll('a');
        if (links.length > 0) {
          const nav = document.createElement('nav');
          nav.classList.add('footer-nav');
          const list = document.createElement('ul');

          links.forEach((link) => {
            const listItem = document.createElement('li');
            listItem.append(link);
            list.append(listItem);
          });

          nav.append(list);
          column.replaceChildren(nav);
        }

        // Handle social media icons (if column has specific social class)
        const socialElements = column.querySelectorAll('[class*="social"], [class*="icon"]');
        if (socialElements.length > 0) {
          column.classList.add('footer-social');
        }

        // Handle copyright/legal text
        const paragraphs = column.querySelectorAll('p');
        if (paragraphs.length > 0) {
          const hasOnlyText = paragraphs.length > 0
            && column.querySelectorAll('a, img, picture').length === 0;
          if (hasOnlyText) {
            column.classList.add('footer-text');
          }
        }

        // Handle contact info
        if (column.textContent.includes('@') || column.textContent.includes('+')) {
          column.classList.add('footer-contact');
        }
      });
    }
  });

  // Add footer attribution if not present
  const hasAttribution = block.querySelector('.footer-attribution');
  if (!hasAttribution) {
    const attribution = document.createElement('div');
    attribution.classList.add('footer-attribution');
    const year = new Date().getFullYear();
    attribution.textContent = `© ${year}. All rights reserved.`;
    block.append(attribution);
  }
}