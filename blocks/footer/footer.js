/**
 * decorate the footer block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  // Group rows into footer sections
  const sections = [];
  let currentSection = null;

  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');

    if (cells.length === 1) {
      // Single cell - likely a heading or section divider
      const cell = cells[0];
      const heading = cell.querySelector('h2, h3, h4, h5, h6');

      if (heading) {
        // Start a new section
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = {
          heading,
          content: [],
        };
      } else {
        // Add to current section or create new one
        if (!currentSection) {
          currentSection = {
            heading: null,
            content: [],
          };
        }
        currentSection.content.push(cell);
      }
    } else if (cells.length > 1) {
      // Multi-cell row - typically links or contact info
      if (!currentSection) {
        currentSection = {
          heading: null,
          content: [],
        };
      }
      currentSection.content.push(row);
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  // Build footer structure
  const footer = document.createElement('footer');
  const footerContent = document.createElement('div');
  footerContent.className = 'footer-content';

  // Create sections
  sections.forEach((section) => {
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'footer-section';

    if (section.heading) {
      const headingWrapper = document.createElement('div');
      headingWrapper.className = 'footer-section-title';
      section.heading.replaceWith(headingWrapper);
      headingWrapper.append(section.heading);
      sectionDiv.append(headingWrapper);
    }

    if (section.content.length > 0) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'footer-section-content';
      section.content.forEach((content) => {
        contentWrapper.append(content);
      });
      sectionDiv.append(contentWrapper);

      // Process links for social media icons if they contain social class
      const socialLinks = contentWrapper.querySelectorAll('a');
      socialLinks.forEach((link) => {
        const href = link.href || '';
        const text = link.textContent.toLowerCase();

        if (
          href.includes('facebook.com')
          || text.includes('facebook')
        ) {
          link.classList.add('social-link', 'facebook');
        } else if (
          href.includes('twitter.com')
          || href.includes('x.com')
          || text.includes('twitter')
          || text.includes('x')
        ) {
          link.classList.add('social-link', 'twitter');
        } else if (
          href.includes('instagram.com')
          || text.includes('instagram')
        ) {
          link.classList.add('social-link', 'instagram');
        } else if (
          href.includes('linkedin.com')
          || text.includes('linkedin')
        ) {
          link.classList.add('social-link', 'linkedin');
        } else if (
          href.includes('youtube.com')
          || text.includes('youtube')
        ) {
          link.classList.add('social-link', 'youtube');
        } else if (
          href.startsWith('mailto:')
          || text.includes('email')
        ) {
          link.classList.add('footer-link', 'email-link');
        } else if (
          href.startsWith('tel:')
          || text.includes('phone')
        ) {
          link.classList.add('footer-link', 'phone-link');
        } else {
          link.classList.add('footer-link');
        }
      });
    }

    footerContent.append(sectionDiv);
  });

  footer.append(footerContent);

  // Add copyright section at the bottom
  const copyrightSection = document.createElement('div');
  copyrightSection.className = 'footer-copyright';

  // Look for copyright text in remaining content
  const allText = block.innerText;
  if (allText.includes('©') || allText.includes('Copyright')) {
    const copyrightPara = block.querySelector('p');
    if (copyrightPara) {
      const copyrightContent = document.createElement('p');
      copyrightContent.textContent = copyrightPara.textContent;
      copyrightSection.append(copyrightContent);
    }
  }

  if (copyrightSection.children.length > 0) {
    footer.append(copyrightSection);
  }

  // Replace block content with structured footer
  block.replaceChildren(footer);
}