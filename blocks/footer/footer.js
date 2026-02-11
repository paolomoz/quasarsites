/**
 * decorate the footer block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // Create footer container structure
  const footer = document.createElement('div');
  footer.className = 'footer-container';

  // Process rows into sections
  let currentSection = null;
  const sections = {
    navigation: [],
    newsletter: null,
    social: null,
    copyright: null,
  };

  rows.forEach((row) => {
    const rowText = row.textContent.trim().toLowerCase();

    // Identify section type by content
    if (rowText.includes('social') || rowText.includes('follow')) {
      sections.social = row;
    } else if (rowText.includes('newsletter') || rowText.includes('subscribe')) {
      sections.newsletter = row;
    } else if (rowText.includes('copyright') || rowText.includes('©') || rowText.includes('all rights')) {
      sections.copyright = row;
    } else {
      // Treat as navigation links
      sections.navigation.push(row);
    }
  });

  // Build footer structure
  const mainContent = document.createElement('div');
  mainContent.className = 'footer-main';

  // Add navigation section
  if (sections.navigation.length > 0) {
    const navSection = document.createElement('div');
    navSection.className = 'footer-navigation';

    sections.navigation.forEach((navRow) => {
      const links = navRow.querySelectorAll('a');
      if (links.length > 0) {
        const navColumn = document.createElement('div');
        navColumn.className = 'footer-column';
        navColumn.append(...links);
        navSection.append(navColumn);
      }
    });

    mainContent.append(navSection);
  }

  // Add social links section
  if (sections.social) {
    const socialSection = document.createElement('div');
    socialSection.className = 'footer-social';

    const socialLinks = sections.social.querySelectorAll('a');
    if (socialLinks.length > 0) {
      socialLinks.forEach((link) => {
        link.className = 'social-link';
      });
      socialSection.append(...socialLinks);
    }

    mainContent.append(socialSection);
  }

  // Add newsletter section
  if (sections.newsletter) {
    const newsletterSection = document.createElement('div');
    newsletterSection.className = 'footer-newsletter';

    const inputs = sections.newsletter.querySelectorAll('input');
    const buttons = sections.newsletter.querySelectorAll('button');
    const paragraphs = sections.newsletter.querySelectorAll('p');

    if (paragraphs.length > 0) {
      const title = document.createElement('h3');
      title.textContent = paragraphs[0].textContent;
      newsletterSection.append(title);
    }

    if (inputs.length > 0 || buttons.length > 0) {
      const form = document.createElement('div');
      form.className = 'newsletter-form';

      inputs.forEach((input) => {
        form.append(input);
      });

      buttons.forEach((button) => {
        button.className = 'newsletter-submit';
        form.append(button);
      });

      newsletterSection.append(form);
    }

    mainContent.append(newsletterSection);
  }

  footer.append(mainContent);

  // Add copyright section
  if (sections.copyright) {
    const copyrightSection = document.createElement('div');
    copyrightSection.className = 'footer-copyright';

    const copyrightText = sections.copyright.cloneNode(true);
    copyrightSection.append(copyrightText);

    footer.append(copyrightSection);
  }

  // Replace block content with structured footer
  block.replaceChildren(footer);
}