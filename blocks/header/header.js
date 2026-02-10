import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the header block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');
  const header = document.createElement('header');
  header.className = 'header';

  // Extract logo and nav from authored content
  let logoContent = null;
  let navContent = null;

  if (rows.length >= 1) {
    logoContent = rows[0];
  }
  if (rows.length >= 2) {
    navContent = rows[1];
  }

  // Build logo section
  if (logoContent) {
    const logoSection = document.createElement('div');
    logoSection.className = 'header-logo';

    const img = logoContent.querySelector('img');
    if (img) {
      const picture = createOptimizedPicture(img.src, 'AirPulse Pro', false, [{ width: '200' }]);
      logoSection.append(picture);
    } else {
      const logoText = logoContent.textContent.trim();
      const logoLink = document.createElement('a');
      logoLink.href = '/';
      logoLink.className = 'logo-text';
      logoLink.textContent = logoText || 'AirPulse Pro';
      logoSection.append(logoLink);
    }

    header.append(logoSection);
  }

  // Build navigation section
  if (navContent) {
    const nav = document.createElement('nav');
    nav.className = 'header-nav';

    const links = navContent.querySelectorAll('a');
    if (links.length > 0) {
      const ul = document.createElement('ul');
      ul.className = 'nav-menu';

      links.forEach((link) => {
        const li = document.createElement('li');
        const navLink = document.createElement('a');
        navLink.href = link.href;
        navLink.textContent = link.textContent;
        li.append(navLink);
        ul.append(li);
      });

      nav.append(ul);
    } else {
      const textContent = navContent.textContent.trim();
      if (textContent) {
        const ul = document.createElement('ul');
        ul.className = 'nav-menu';

        const menuItems = ['Home', 'About', 'Specs', 'Shop'];
        menuItems.forEach((item) => {
          const li = document.createElement('li');
          const link = document.createElement('a');
          link.href = `/${item.toLowerCase()}`;
          link.textContent = item;
          li.append(link);
          ul.append(li);
        });

        nav.append(ul);
      }
    }

    header.append(nav);
  }

  // Add mobile menu toggle
  const menuToggle = document.createElement('button');
  menuToggle.className = 'header-menu-toggle';
  menuToggle.setAttribute('aria-label', 'Toggle menu');
  menuToggle.innerHTML = '<span></span><span></span><span></span>';

  header.append(menuToggle);

  // Replace block content with decorated header
  block.replaceChildren(header);

  // Mobile menu functionality
  menuToggle.addEventListener('click', () => {
    header.classList.toggle('menu-open');
  });

  // Close menu when link is clicked
  const navLinks = header.querySelectorAll('.nav-menu a');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('menu-open');
    });
  });
}