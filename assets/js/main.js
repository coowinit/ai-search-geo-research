(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const menu = $('menu');
  const close = $('close');
  const overlay = $('overlay');
  const toc = $('toc');
  const mobile = matchMedia('(max-width: 760px)');
  const background = [document.querySelector('header'), $('main'), document.querySelector('.back'), document.querySelector('.skip')].filter(Boolean);
  let open = false;

  function toggle(value, restore = true) {
    open = value && mobile.matches;
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    overlay.hidden = !open;
    if (open) {
      // Reveal the current chapter when opening the mobile drawer.
      const activeLink = toc.querySelector('a.active');
      const group = activeLink?.closest('.toc-group');
      if (group) group.open = true;
      toc.setAttribute('role', 'dialog');
      toc.setAttribute('aria-modal', 'true');
      requestAnimationFrame(() => { if (open) close.focus(); });
      setTimeout(() => { if (open && !toc.contains(document.activeElement)) close.focus(); }, 250);
    } else {
      toc.removeAttribute('role');
      toc.removeAttribute('aria-modal');
    }
    background.forEach(el => { el.inert = open; });
    if (!open && restore && mobile.matches) menu.focus();
  }
  menu.addEventListener('click', () => toggle(!open));
  close.addEventListener('click', () => toggle(false));
  overlay.addEventListener('click', () => toggle(false));
  toc.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !open) return;
    toggle(false, false);
    const target = $(link.hash.slice(1));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') toggle(false);
    if (event.key === 'Tab') {
      const nodes = [...toc.querySelectorAll('button, summary, a[href]')].filter(el => el.getClientRects().length > 0);
      if (event.shiftKey && document.activeElement === nodes[0]) {
        event.preventDefault(); nodes.at(-1).focus();
      } else if (!event.shiftKey && document.activeElement === nodes.at(-1)) {
        event.preventDefault(); nodes[0].focus();
      }
    }
  });
  mobile.addEventListener('change', () => { if (open) toggle(false, false); });

  // Scroll progress and chapter highlighting; do not scroll the document via the sidebar.
  const chapters = [...document.querySelectorAll('.chapter')];
  const links = [...toc.querySelectorAll('a[href^="#"]')];
  let queued = false;
  let previous = null;
  function update() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $('progress').style.width = `${max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0}%`;
    let active = chapters[0];
    for (const section of chapters) {
      if (section.getBoundingClientRect().top <= 125) active = section;
      else break;
    }
    if (max > 0 && scrollY >= max - 2) active = chapters.at(-1);
    for (const link of links) {
      const on = link.hash === `#${active.id}`;
      link.classList.toggle('active', on);
      if (on) {
        link.setAttribute('aria-current', 'location');
        const group = link.closest('.toc-group');
        // Only open on chapter changes; respect a manual collapse while reading.
        if (group && previous !== active) group.open = true;
        if (previous !== active && !mobile.matches) {
          const a = link.getBoundingClientRect();
          const b = toc.getBoundingClientRect();
          if (a.bottom > b.bottom) toc.scrollTop += a.bottom - b.bottom + 12;
          if (a.top < b.top) toc.scrollTop -= b.top - a.top + 12;
        }
      } else link.removeAttribute('aria-current');
    }
    toc.querySelectorAll('.toc-group').forEach(group => {
      group.classList.toggle('is-current', Boolean(group.querySelector('a.active')));
    });
    previous = active;
    queued = false;
  }
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();

  // Citation rate: all valid answers vs. confirmed-search subset.
  const total = $('total');
  const searched = $('searched');
  const hits = $('hits');
  const other = $('other-hits');
  const missing = $('missing');
  function calculateRates() {
    searched.max = total.value;
    searched.value = Math.min(+searched.value, +total.value);
    hits.max = searched.value;
    hits.value = Math.min(+hits.value, +searched.value);
    other.max = +total.value - +searched.value;
    other.value = Math.min(+other.value, +other.max);
    for (const el of [total, searched, hits, other, missing]) $(el.id + '-out').value = el.value;
    const n = +total.value;
    const m = +missing.value;
    const k = +hits.value + +other.value;
    const pct = (x, d) => d ? (100 * x / d).toFixed(1) + '%' : 'NA';
    $('overall').textContent = pct(k, n);
    $('missing-rate').textContent = pct(m, n + m);
    $('bounds').textContent = n + m ? `${pct(k, n + m)}–${pct(k + m, n + m)}` : 'NA';
    $('conditional').textContent = +searched.value ? (100 * +hits.value / +searched.value).toFixed(1) + '%' : 'NA';
  }
  [total, searched, hits, other, missing].forEach(el => el.addEventListener('input', calculateRates));
  calculateRates();

  // Jaccard similarity: two empty sets are undefined by this protocol.
  const choices = [...document.querySelectorAll('#similarity input[type="checkbox"]')];
  function calculateSimilarity() {
    const selected = key => choices.filter(el => el.dataset.set === key && el.checked).map(el => el.value);
    const a = selected('A');
    const b = selected('B');
    const intersection = a.filter(value => b.includes(value));
    const union = new Set([...a, ...b]);
    $('intersection').textContent = intersection.length;
    $('union').textContent = union.size;
    $('jaccard').textContent = union.size ? (100 * intersection.length / union.size).toFixed(1) + '%' : 'NA';
  }
  choices.forEach(el => el.addEventListener('change', calculateSimilarity));
  $('reset-sim').addEventListener('click', () => {
    choices.forEach(el => { el.checked = (el.dataset.set === 'A' ? 'ABDF' : 'ADEG').includes(el.value); });
    calculateSimilarity();
  });
  calculateSimilarity();
})();
