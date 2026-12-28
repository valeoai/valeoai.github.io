(function () {
  'use strict';
  const cards = Array.from(document.querySelectorAll('[data-repos-root] .repo'));
  if (!cards.length) return;
  const chips = Array.from(document.querySelectorAll('.filter-chips .chip'));
  const input = document.querySelector('[data-repos-search]');
  const none = document.querySelector('[data-repos-none]');
  const list = document.querySelector('[data-repos-root]');
  let axis = 'all';

  function apply() {
    const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    cards.forEach(card => {
      const ok = (axis === 'all' || card.dataset.axes.split(' ').includes(axis)) &&
        words.every(w => card.dataset.search.includes(w));
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    none.hidden = shown !== 0;
  }

  // Soft fade when a filter is picked (not while typing in the search box).
  function fade() {
    if (!list.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    list.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
  }

  chips.forEach(chip => chip.addEventListener('click', () => {
    if (chip.dataset.axis === axis) return;
    axis = chip.dataset.axis;
    chips.forEach(c => c.classList.toggle('is-active', c === chip));
    apply();
    fade();
  }));
  input.addEventListener('input', apply);
  apply();
})();
