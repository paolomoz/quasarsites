import { createOptimizedPicture, loadCSS } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Load header CSS
  await loadCSS(`${window.hlx.codeBasePath}/blocks/header/header.css`);

  const rows = block.querySelectorAll(':scope > div');

  // Structure: Row 1 = Logo/Brand, Row 2 = Nav items, Row 3 = Shopping links (optional)
  const headerWrapper = document.createElement('div');
  headerWrapper.className = 'header-wrapper';

  const topBar = document.createElement('div');
  topBar.className = 'header-top';

  // Process logo/brand (first row)
  if (rows[0]) {
    const brandRow = rows[0];
    const brand = document.createElement('div');
    brand.className = 'header-brand';

    const brandContent = brandRow.querySelectorAll(':scope > *');
    brandContent.forEach((item) => {
      // Handle images as logo
      if (item.querySelector('img')) {
        const img = item.querySelector('img');
        const picture = createOptimizedPicture(img.src, img.alt || 'Logo', false, [{ width: '200' }]);
        brand.append(picture);
      } else if (item.textContent.trim()) {
        // Handle text brand
        const brandText = document.createElement('span');
        brandText.className = 'brand-text';
        brandText.textContent = item.textContent.trim();
        brand.append(brandText);
      }
    });

    topBar.append(brand);
  }

  // Process navigation menu (second row)
  if (rows[1]) {
    const navRow = rows[1];
    const nav = document.createElement('nav');
    nav.className = 'header-nav';

    const navItems = navRow.querySelectorAll(':scope > *');
    const navList = document.createElement('ul');
    navList.className = 'nav-list';

    navItems.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'nav-item';

      const link = item.querySelector('a');
      if (link) {
        const navLink = document.createElement('a');
        navLink.href = link.href;
        navLink.className = 'nav-link';
        navLink.textContent = link.textContent;
        li.append(navLink);
      } else if (item.textContent.trim()) {
        li.textContent = item.textContent.trim();
      }

      navList.append(li);
    });

    nav.append(navList);
    topBar.append(nav);
  }

  headerWrapper.append(topBar);

  // Process shopping/utility links (third row, optional)
  if (rows[2]) {
    const utilityRow = rows[2];
    const utilities = document.createElement('div');
    utilities.className = 'header-utilities';

    const utilityItems = utilityRow.querySelectorAll(':scope > *');
    const utilityList = document.createElement('ul');
    utilityList.className = 'utility-list';

    utilityItems.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'utility-item';

      const link = item.querySelector('a');
      if (link) {
        const utilLink = document.createElement('a');
        utilLink.href = link.href;
        utilLink.className = 'utility-link';
        utilLink.textContent = link.textContent;
        li.append(utilLink);
      } else if (item.textContent.trim()) {
        li.textContent = item.textContent.trim();
      }

      utilityList.append(li);
    });

    utilities.append(utilityList);
    headerWrapper.append(utilities);
  }

  // Handle mobile menu toggle
  const menuToggle = document.createElement('button');
  menuToggle.className = 'header-menu-toggle';
  menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
  menuToggle.innerHTML = '<span></span><span></span><span></span>';

  const nav = headerWrapper.querySelector('.header-nav');
  if (nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      menuToggle.classList.toggle('open');
    });

    topBar.append(menuToggle);
  }

  // Handle variants
  if (block.classList.contains('dark')) {
    headerWrapper.classList.add('dark');
  }

  if (block.classList.contains('sticky')) {
    headerWrapper.classList.add('sticky');
  }

  block.replaceChildren(headerWrapper);
}