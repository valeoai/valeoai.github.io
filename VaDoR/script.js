const trackSwitch = document.querySelector('#study-switch');
const trackButtons = trackSwitch.querySelectorAll('button[data-track]');
const trackPanels = document.querySelectorAll('[data-track-panel]');

function showTrack(track) {
  trackButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.track === track));
  });
  trackPanels.forEach((panel) => {
    panel.hidden = panel.dataset.trackPanel !== track;
  });
}

trackButtons.forEach((button) => {
  button.addEventListener('click', () => showTrack(button.dataset.track));
});
showTrack('pai');
trackSwitch.hidden = false;

const copyButton = document.querySelector('#copy-citation');
const bibtex = document.querySelector('#bibtex');
const copyStatus = document.querySelector('#copy-status');

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(bibtex.textContent);
    copyStatus.textContent = 'BibTeX copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(bibtex);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'BibTeX selected. Use your browser’s copy command.';
  }
});

const figureLightbox = document.querySelector('#figure-lightbox');
const lightboxImage = document.querySelector('#lightbox-image');

if (typeof figureLightbox.showModal === 'function') {
  document.querySelectorAll('.figure-link').forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const image = link.querySelector('img');
      lightboxImage.src = link.href;
      lightboxImage.alt = image.alt;
      figureLightbox.style.setProperty('--figure-ratio', Number(image.getAttribute('width')) / Number(image.getAttribute('height')));
      figureLightbox.showModal();
    });
  });

  figureLightbox.querySelector('.lightbox-close').addEventListener('click', () => {
    figureLightbox.close();
  });
  figureLightbox.addEventListener('click', (event) => {
    if (event.target === figureLightbox) figureLightbox.close();
  });
}
