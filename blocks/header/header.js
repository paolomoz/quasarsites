import { toClassName } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Get header rows
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // First row typically contains logo/brand
  const brandRow = rows[0];
  const brandContent = brandRow.querySelector('div');
  
  if (brandContent) {
    const brand = document.createElement('div');
    brand.className = 'header-brand';
    
    // Move logo/brand content
    const logoLink = brandContent.querySelector('a');
    const logoImage = brandContent.querySelector('picture');
    
    if (logoLink || logoImage) {
      if (logoLink) {
        logoLink.className = 'header-logo-link';
        brand.append(logoLink);
      } else if (logoImage) {
        const logoLink2 = document.createElement('a');
        logoLink2.className = 'header-logo-link';
        logoLink2.href = '/';
        logoImage.replaceWith(logoImage);
        logoLink2.append(logoImage);
        brand.append(logoLink2);
      }
    }
    
    brandRow.replaceWith(brand);
  }

  // Remaining rows contain navigation
  const navContainer = document.createElement('nav');
  navContainer.className = 'header-nav';

  if (rows.length > 1) {
    const navRow = rows[1];
    const navItems = navRow.querySelectorAll(':scope > div');

    if (navItems.length > 0) {
      const navList = document.createElement('ul');
      navList.className = 'header-nav-list';

      navItems.forEach((item) => {
        const link = item.querySelector('a');
        if (link) {
          const li = document.createElement('li');
          li.className = 'header-nav-item';
          li.append(link);
          navList.append(li);
        }
      });

      navContainer.append(navList);
      navRow.replaceWith(navContainer);
    }
  }

  // Handle sticky header variant
  if (block.classList.contains('sticky')) {
    block.classList.add('sticky-header');
  }

  // Handle transparent variant
  if (block.classList.contains('transparent')) {
    block.classList.add('transparent-header');
  }

  // Ensure main structure
  block.classList.add('header-block');
}