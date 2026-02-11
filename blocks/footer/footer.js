/**
 * decorate the footer block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');

    if (cols.length === 1) {
      // Single column - likely copyright or legal text
      const col = cols[0];
      col.classList.add('footer-col', 'footer-col-full');
    } else if (cols.length > 1) {
      // Multiple columns - navigation, social, etc.
      cols.forEach((col, index) => {
        col.classList.add('footer-col', `footer-col-${index + 1}`);

        // Process lists within columns
        const lists = col.querySelectorAll('ul, ol');
        lists.forEach((list) => {
          list.classList.add('footer-list');
          const items = list.querySelectorAll('li');
          items.forEach((item) => {
            item.classList.add('footer-list-item');
          });
        });

        // Process headings
        const headings = col.querySelectorAll('h1, h2, h3, h4, h5, h6');
        headings.forEach((heading) => {
          heading.classList.add('footer-heading');
        });

        // Process links
        const links = col.querySelectorAll('a');
        links.forEach((link) => {
          link.classList.add('footer-link');

          // Handle social media links
          const href = link.href.toLowerCase();
          if (href.includes('facebook')) {
            link.classList.add('social-facebook');
          } else if (href.includes('twitter') || href.includes('x.com')) {
            link.classList.add('social-twitter');
          } else if (href.includes('linkedin')) {
            link.classList.add('social-linkedin');
          } else if (href.includes('instagram')) {
            link.classList.add('social-instagram');
          } else if (href.includes('youtube')) {
            link.classList.add('social-youtube');
          }
        });
      });
    }
  });

  // Process any top-level paragraphs (copyright text)
  const paragraphs = block.querySelectorAll(':scope > div > p');
  paragraphs.forEach((p) => {
    if (p.textContent.toLowerCase().includes('©') || p.textContent.toLowerCase().includes('copyright')) {
      p.classList.add('footer-copyright');
    }
  });

  block.classList.add('footer-initialized');
}