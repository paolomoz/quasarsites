import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * decorate the hero block
 * @param {Element} block the block
 */
export default async function decorate(block) {
  // Extract content from authored structure
  const rows = block.querySelectorAll(':scope > div');

  // Expected structure:
  // Row 1: Background image/video
  // Row 2: Headline
  // Row 3: Subheading
  // Row 4: CTA button (optional)

  const container = document.createElement('div');
  container.className = 'hero-container';

  // Process background (image or video)
  if (rows[0]) {
    const backgroundRow = rows[0];
    const picture = backgroundRow.querySelector('picture');
    const video = backgroundRow.querySelector('video');

    if (picture) {
      const figure = document.createElement('figure');
      figure.className = 'hero-background';
      figure.append(picture);
      container.append(figure);
    } else if (video) {
      const videoWrapper = document.createElement('div');
      videoWrapper.className = 'hero-background hero-video';
      videoWrapper.append(video);
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      container.append(videoWrapper);
    }
  }

  // Create content overlay
  const content = document.createElement('div');
  content.className = 'hero-content';

  // Process headline
  if (rows[1]) {
    const headlineRow = rows[1];
    const heading = headlineRow.querySelector('h1, h2, h3, p');

    if (heading) {
      const h1 = document.createElement('h1');
      h1.className = 'hero-headline';
      h1.textContent = heading.textContent;
      content.append(h1);
    }
  }

  // Process subheading
  if (rows[2]) {
    const subheadingRow = rows[2];
    const paragraph = subheadingRow.querySelector('p');

    if (paragraph) {
      const subheading = document.createElement('p');
      subheading.className = 'hero-subheading';
      subheading.textContent = paragraph.textContent;
      content.append(subheading);
    }
  }

  // Process CTA button
  if (rows[3]) {
    const ctaRow = rows[3];
    const link = ctaRow.querySelector('a');

    if (link) {
      const button = document.createElement('a');
      button.className = 'hero-cta button';
      button.href = link.href;
      button.textContent = link.textContent;
      button.target = link.target || '_self';
      button.rel = link.rel || '';
      content.append(button);
    }
  }

  container.append(content);

  // Handle variants
  if (block.classList.contains('dark')) {
    container.classList.add('hero-dark');
  }

  if (block.classList.contains('light')) {
    container.classList.add('hero-light');
  }

  if (block.classList.contains('center')) {
    content.classList.add('hero-center');
  }

  if (block.classList.contains('right')) {
    content.classList.add('hero-right');
  }

  // Replace block content with decorated structure
  block.replaceChildren(container);
}