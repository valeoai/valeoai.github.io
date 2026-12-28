(function () {
  'use strict';

  const root = document.querySelector('[data-publications-root]');
  if (!root) return;

  const chips = Array.from(document.querySelectorAll('.filter-chips .chip'));
  const searchInput = document.querySelector('[data-publications-search]');
  const entries = Array.from(root.querySelectorAll('li.pub-entry'));
  const yearMarkers = Array.from(root.querySelectorAll('li.year-marker'));
  const noResults = root.querySelector('.no-results');

  let activeAxis = 'all';
  let searchTerm = '';

  // On phones the full list is very long: collapse all but the two most
  // recent years. Any filter or search ignores the collapsing.
  const phone = window.matchMedia('(max-width: 575px)');
  const yearOf = m => m.dataset.yearMarker;
  const collapsed = new Set(yearMarkers.slice(2).map(yearOf));
  const toggles = [];

  function buildToggles() {
    yearMarkers.forEach(marker => {
      const year = yearOf(marker);
      const heading = marker.querySelector('.year-header');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'year-toggle';
      btn.textContent = year;
      btn.dataset.count = entries.filter(e => e.dataset.year === year).length;
      btn.addEventListener('click', () => {
        if (!collapsed.delete(year)) collapsed.add(year);
        apply();
      });
      heading.replaceChildren(btn);
      toggles.push([btn, year]);
    });
  }

  function getUrlAxis() {
    const params = new URLSearchParams(window.location.hash.slice(1));
    const axis = params.get('axis');
    if (!axis) return 'all';
    return chips.some(c => c.dataset.axis === axis) ? axis : 'all';
  }

  function setUrlAxis(axis) {
    const params = new URLSearchParams(window.location.hash.slice(1));
    if (axis === 'all') params.delete('axis');
    else params.set('axis', axis);
    const fragment = params.toString();
    const url = window.location.pathname + window.location.search + (fragment ? '#' + fragment : '');
    window.history.replaceState({}, '', url);
  }

  function apply() {
    let visibleCount = 0;
    if (phone.matches && !toggles.length) buildToggles();
    const collapsing = phone.matches && activeAxis === 'all' && !searchTerm;
    toggles.forEach(([btn, year]) => {
      btn.setAttribute('aria-expanded', String(!(collapsing && collapsed.has(year))));
      btn.disabled = !collapsing;
    });
    entries.forEach(li => {
      const axes = (li.dataset.axes || '').split(/\s+/).filter(Boolean);
      const searchHaystack = li.dataset.search || '';
      const axisMatch = activeAxis === 'all' || axes.includes(activeAxis);
      const searchMatch = !searchTerm || searchHaystack.includes(searchTerm);
      const visible = axisMatch && searchMatch;
      li.dataset.match = visible;
      li.hidden = !visible || (collapsing && collapsed.has(li.dataset.year));
      if (visible) visibleCount += 1;
    });

    // Hide year markers that have no visible entries below them (before next marker).
    yearMarkers.forEach((marker, idx) => {
      const nextMarker = yearMarkers[idx + 1] || null;
      let node = marker.nextElementSibling;
      let anyVisible = false;
      while (node && node !== nextMarker) {
        if (node.classList.contains('pub-entry') && node.dataset.match === 'true') {
          anyVisible = true;
          break;
        }
        node = node.nextElementSibling;
      }
      marker.hidden = !anyVisible;
    });

    if (noResults) noResults.hidden = visibleCount !== 0;
  }

  // Soft fade when a filter is picked (not while typing in the search box).
  function fade() {
    if (!root.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, easing: 'ease-out' });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (chip.dataset.axis === activeAxis) return;
      activeAxis = chip.dataset.axis;
      chips.forEach(c => c.classList.toggle('is-active', c === chip));
      setUrlAxis(activeAxis);
      apply();
      fade();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      apply();
    });
  }

  phone.addEventListener('change', apply);

  // Init from URL
  activeAxis = getUrlAxis();
  chips.forEach(c => c.classList.toggle('is-active', c.dataset.axis === activeAxis));
  apply();
})();
