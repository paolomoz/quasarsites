import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Structure: row 0 = logo, row 1 = nav links, row 2 = CTA button
  const headerContent = document.createElement('div');
  headerContent.className = 'header-content';

  // Logo section
  if (rows[0]) {
    const logoRow = rows[0];
    const logo = document.createElement('div');
    logo.className = 'header-logo';

    const picture = logoRow.querySelector('picture');
    const link = logoRow.querySelector('a');

    if (picture) {
      if (link) {
        link.replaceChildren(picture);
        logo.append(link);
      } else {
        logo.append(picture);
      }
    } else {
      const text = logoRow.textContent.trim();
      if (text) {
        logo.textContent = text;
      }
    }

    headerContent.append(logo);
  }

  // Navigation menu
  if (rows[1]) {
    const navRow = rows[1];
    const nav = document.createElement('nav');
    nav.className = 'header-nav';

    const links = navRow.querySelectorAll('a');
    const navList = document.createElement('ul');
    navList.className = 'header-nav-list';

    links.forEach((link) => {
      const listItem = document.createElement('li');
      listItem.append(link);
      navList.append(listItem);
    });

    nav.append(navList);
    headerContent.append(nav);
  }

  // CTA Button section
  if (rows[2]) {
    const ctaRow = rows[2];
    const cta = document.createElement('div');
    cta.className = 'header-cta';

    const button = ctaRow.querySelector('a');
    if (button) {
      button.className = 'button cta-button';
      cta.append(button);
    }

    headerContent.append(cta);
  }

  // Mobile menu toggle
  const toggle = document.createElement('button');
  toggle.className = 'header-menu-toggle';
  toggle.setAttribute('aria-label', 'Toggle menu');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.innerHTML = '<span></span><span></span><span></span>';

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    headerContent.classList.toggle('menu-open');
  });

  // Clear block and add decorated content
  block.replaceChildren(toggle, headerContent);
  block.classList.add('block-header');
}