import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Get all rows from the block
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // First row typically contains logo/branding
  const brandingRow = rows[0];
  const brandingCells = brandingRow.querySelectorAll(':scope > div');

  // Create header wrapper
  const headerWrapper = document.createElement('div');
  headerWrapper.className = 'header-wrapper';

  // Process branding (logo and company name)
  if (brandingCells.length > 0) {
    const brandingSection = document.createElement('div');
    brandingSection.className = 'header-brand';

    // Check for image (logo)
    const logoImg = brandingCells[0].querySelector('img');
    if (logoImg) {
      const logoLink = document.createElement('a');
      logoLink.href = '/';
      logoLink.className = 'header-logo';

      // Create optimized picture or use existing image
      if (logoImg.src) {
        const picture = createOptimizedPicture(logoImg.src, 'Logo', false, [{ width: '200' }]);
        logoLink.append(picture);
      }

      brandingSection.append(logoLink);
    }

    // Check for branding text/company name
    if (brandingCells.length > 1) {
      const brandText = brandingCells[1].textContent.trim();
      if (brandText) {
        const brandName = document.createElement('span');
        brandName.className = 'header-brand-name';
        brandName.textContent = brandText;
        brandingSection.append(brandName);
      }
    }

    headerWrapper.append(brandingSection);
  }

  // Process navigation menu from remaining rows
  if (rows.length > 1) {
    const navSection = document.createElement('nav');
    navSection.className = 'header-nav';

    const navList = document.createElement('ul');
    navList.className = 'header-menu';

    // Iterate through menu rows (skip first branding row)
    for (let i = 1; i < rows.length; i += 1) {
      const menuRow = rows[i];
      const menuCells = menuRow.querySelectorAll(':scope > div');

      menuCells.forEach((cell) => {
        const link = cell.querySelector('a');
        if (link) {
          const listItem = document.createElement('li');
          listItem.className = 'header-menu-item';

          // Re-use the link element
          link.className = 'header-menu-link';
          listItem.append(link);

          navList.append(listItem);
        } else {
          // If no link, use text as label
          const text = cell.textContent.trim();
          if (text) {
            const listItem = document.createElement('li');
            listItem.className = 'header-menu-item';
            const span = document.createElement('span');
            span.className = 'header-menu-label';
            span.textContent = text;
            listItem.append(span);
            navList.append(listItem);
          }
        }
      });
    }

    navSection.append(navList);
    headerWrapper.append(navSection);
  }

  // Create mobile menu toggle button
  const mobileToggle = document.createElement('button');
  mobileToggle.className = 'header-mobile-toggle';
  mobileToggle.setAttribute('aria-label', 'Toggle navigation menu');
  mobileToggle.setAttribute('aria-expanded', 'false');

  const toggleIcon = document.createElement('span');
  toggleIcon.className = 'header-mobile-toggle-icon';
  mobileToggle.append(toggleIcon);

  headerWrapper.append(mobileToggle);

  // Add mobile menu toggle functionality
  mobileToggle.addEventListener('click', () => {
    const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', !isExpanded);
    headerWrapper.classList.toggle('header-mobile-open');
  });

  // Close mobile menu when a link is clicked
  const menuLinks = headerWrapper.querySelectorAll('.header-menu-link');
  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileToggle.setAttribute('aria-expanded', 'false');
      headerWrapper.classList.remove('header-mobile-open');
    });
  });

  // Handle variants
  if (block.classList.contains('sticky')) {
    headerWrapper.classList.add('header-sticky');
  }

  if (block.classList.contains('dark')) {
    headerWrapper.classList.add('header-dark');
  }

  // Replace block content with decorated header
  block.replaceChildren(headerWrapper);
}