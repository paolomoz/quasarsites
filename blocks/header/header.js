import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block element
 */
export default async function decorate(block) {
  // Get all rows from the block
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // First row: brand/logo
  const brandRow = rows[0];
  const brandContent = brandRow.querySelector('p, picture, img');

  // Create header wrapper
  const headerWrapper = document.createElement('div');
  headerWrapper.className = 'header-wrapper';

  // Create brand section
  const brandSection = document.createElement('div');
  brandSection.className = 'header-brand';

  if (brandContent?.tagName === 'PICTURE' || brandContent?.tagName === 'IMG') {
    // If it's an image, wrap it
    const brandLogo = brandContent.tagName === 'PICTURE' 
      ? brandContent 
      : createOptimizedPicture(brandContent.src, brandContent.alt || 'AirPulse Pro', false, [{ width: '200' }]);
    
    const brandLink = document.createElement('a');
    brandLink.href = '/';
    brandLink.className = 'brand-logo';
    brandLink.append(brandLogo);
    brandSection.append(brandLink);
  } else if (brandContent?.textContent) {
    // Text-based brand
    const brandLink = document.createElement('a');
    brandLink.href = '/';
    brandLink.className = 'brand-text';
    brandLink.textContent = brandContent.textContent.trim();
    brandSection.append(brandLink);
  }

  headerWrapper.append(brandSection);

  // Second row: navigation menu
  if (rows.length > 1) {
    const navRow = rows[1];
    const navItems = navRow.querySelectorAll('p, li, a');

    if (navItems.length > 0) {
      const nav = document.createElement('nav');
      nav.className = 'header-nav';

      const navList = document.createElement('ul');
      navList.className = 'nav-menu';

      navItems.forEach((item) => {
        const li = document.createElement('li');
        
        if (item.tagName === 'A') {
          // Already a link, re-use it
          li.append(item);
        } else if (item.tagName === 'LI') {
          // Already a list item, extract content
          const links = item.querySelectorAll('a');
          if (links.length > 0) {
            li.append(...links);
          } else {
            li.textContent = item.textContent.trim();
          }
        } else {
          // Paragraph or text, check for links
          const links = item.querySelectorAll('a');
          if (links.length > 0) {
            li.append(...links);
          } else {
            const link = document.createElement('a');
            link.href = '#';
            link.textContent = item.textContent.trim();
            li.append(link);
          }
        }

        navList.append(li);
      });

      nav.append(navList);
      headerWrapper.append(nav);
    }
  }

  // Third row: secondary/product links (optional)
  if (rows.length > 2) {
    const secondaryRow = rows[2];
    const secondaryItems = secondaryRow.querySelectorAll('p, li, a');

    if (secondaryItems.length > 0) {
      const secondary = document.createElement('div');
      secondary.className = 'header-secondary';

      const secondaryList = document.createElement('ul');
      secondaryList.className = 'secondary-menu';

      secondaryItems.forEach((item) => {
        const li = document.createElement('li');
        
        if (item.tagName === 'A') {
          li.append(item);
        } else if (item.tagName === 'LI') {
          const links = item.querySelectorAll('a');
          if (links.length > 0) {
            li.append(...links);
          } else {
            li.textContent = item.textContent.trim();
          }
        } else {
          const links = item.querySelectorAll('a');
          if (links.length > 0) {
            li.append(...links);
          } else {
            const link = document.createElement('a');
            link.href = '#';
            link.textContent = item.textContent.trim();
            li.append(link);
          }
        }

        secondaryList.append(li);
      });

      secondary.append(secondaryList);
      headerWrapper.append(secondary);
    }
  }

  // Replace block content with decorated header
  block.replaceChildren(headerWrapper);

  // Add sticky variant if specified
  if (block.classList.contains('sticky')) {
    block.classList.add('is-sticky');
  }

  // Add dark variant if specified
  if (block.classList.contains('dark')) {
    block.classList.add('is-dark');
  }
}