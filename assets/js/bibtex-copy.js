// Adds a "Copy" button to the BibTeX block of a publication page.
(function () {
  'use strict';
  if (!navigator.clipboard) return;
  document.querySelectorAll('.publication pre').forEach(pre => {
    const bib = pre.textContent.trim();
    if (!bib.startsWith('@')) return;
    const wrap = document.createElement('div');
    wrap.className = 'bibtex-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bibtex-copy';
    btn.textContent = 'Copy';
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(bib).then(() => { btn.textContent = 'Copied'; }, () => { btn.textContent = 'Copy failed'; });
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
    wrap.appendChild(btn);
  });
})();
