/**
 * decorate the footer block
 * @param {Element} block the block element
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  if (rows.length === 0) return;

  // Create footer structure
  const footer = document.createElement('div');
  footer.className = 'footer-content';

  rows.forEach((row, index) => {
    const cols = row.querySelectorAll(':scope > div');

    if (cols.length === 0) return;

    // First row: Brand/Logo section
    if (index === 0) {
      const brandSection = document.createElement('div');
      brandSection.className = 'footer-brand';
      brandSection.append(...cols);
      footer.append(brandSection);
    }
    // Middle rows: Link columns
    else if (index < rows.length - 1) {
      const linksSection = document.createElement('div');
      linksSection.className = 'footer-links';

      cols.forEach((col) => {
        const linkColumn = document.createElement('div');
        linkColumn.className = 'footer-link-column';
        linkColumn.append(...col.childNodes);
        linksSection.append(linkColumn);
      });

      footer.append(linksSection);
    }
    // Last row: Social/Legal section
    else {
      const bottomSection = document.createElement('div');
      bottomSection.className = 'footer-bottom';
      bottomSection.append(...cols);
      footer.append(bottomSection);
    }
  });

  block.replaceChildren(footer);

  // Decorate social links if present
  const socialLinks = block.querySelectorAll('a[href*="facebook"], a[href*="twitter"], a[href*="instagram"], a[href*="linkedin"], a[href*="youtube"]');
  socialLinks.forEach((link) => {
    link.classList.add('social-link');
  });

  // Decorate legal/copyright text
  const legalText = block.querySelector('.footer-bottom p');
  if (legalText) {
    legalText.classList.add('legal-text');
  }
}