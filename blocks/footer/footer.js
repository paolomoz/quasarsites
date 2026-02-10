/**
 * decorate the footer block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  const rows = block.querySelectorAll(':scope > div');

  rows.forEach((row) => {
    const cols = row.querySelectorAll(':scope > div');

    cols.forEach((col) => {
      // Detect content type and apply appropriate styling
      const headings = col.querySelectorAll('h1, h2, h3, h4, h5, h6');
      const links = col.querySelectorAll('a');
      const forms = col.querySelectorAll('form');

      // Handle social links section
      if (links.length > 0 && headings.length > 0) {
        const heading = headings[0];
        const headingText = heading.textContent.toLowerCase();

        if (headingText.includes('social') || headingText.includes('follow')) {
          col.classList.add('footer-social');
          const linksList = document.createElement('ul');
          links.forEach((link) => {
            const item = document.createElement('li');
            item.append(link);
            linksList.append(item);
          });
          col.append(linksList);
        }
      }

      // Handle newsletter signup section
      if (forms.length > 0) {
        col.classList.add('footer-newsletter');
        const form = forms[0];
        form.classList.add('newsletter-form');

        const inputs = form.querySelectorAll('input');
        inputs.forEach((input) => {
          input.classList.add('newsletter-input');
        });

        const buttons = form.querySelectorAll('button');
        buttons.forEach((button) => {
          button.classList.add('newsletter-button');
        });
      }

      // Handle legal/footer links section
      if (links.length > 0 && !col.classList.contains('footer-social')) {
        const hasHeading = headings.length > 0;
        if (hasHeading) {
          col.classList.add('footer-section');
        }

        // Convert paragraphs with links to lists
        const pars = col.querySelectorAll('p');
        if (pars.length > 0) {
          const linkList = document.createElement('ul');
          pars.forEach((par) => {
            if (par.querySelector('a')) {
              const item = document.createElement('li');
              item.append(par);
              linkList.append(item);
            }
          });

          if (linkList.querySelectorAll('li').length > 0) {
            const firstPar = pars[0];
            firstPar.parentElement.append(linkList);
          }
        }
      }

      // Handle copyright/text-only section
      if (links.length === 0 && headings.length === 0) {
        const text = col.textContent.trim();
        if (text.includes('©') || text.includes('copyright') || text.includes('all rights')) {
          col.classList.add('footer-copyright');
        }
      }
    });
  });

  // Add footer structure class
  block.classList.add('footer-decorated');
}