(() => {
  'use strict';
  const gallery = document.querySelector('.gallery');
  const picker = [...gallery.querySelectorAll('.skin-picker a')];
  const collections = [...gallery.querySelectorAll('.collection')];
  const dialog = gallery.querySelector('dialog');
  const full = dialog.querySelector('img');
  const sizes = [];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const original = dialog.querySelector('a');
  let active;
  let index;

  function selectSkin(hash) {
    const current = hash === '#classic' ? '#classic' : '#panorama';
    for (const link of picker) {
      if (link.hash === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    for (const section of collections) section.hidden = '#' + section.id !== current;
    for (const update of sizes) update();
  }

  for (const link of picker) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      history.replaceState(null, '', link.hash);
      selectSkin(link.hash);
    });
  }
  window.addEventListener('hashchange', () => selectSkin(location.hash));
  for (const shelf of gallery.querySelectorAll('.shelf')) {
    const strip = shelf.querySelector('.strip');
    const prev = shelf.querySelector('.previous');
    const next = shelf.querySelector('.next');
    const update = () => {
      prev.disabled = strip.scrollLeft < 2;
      next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
    };
    sizes.push(update);
    strip.addEventListener('scroll', update, {passive: true});
    function slide(direction) {
      const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
      const count = Math.max(1, Math.floor(strip.clientWidth / step));
      strip.scrollBy({left: direction * count * step, behavior: reduced.matches ? 'instant' : 'smooth'});
    }
    prev.addEventListener('click', () => slide(-1));
    next.addEventListener('click', () => slide(1));
  }
  window.addEventListener('resize', () => sizes.forEach(update => update()));
  gallery.classList.add('interactive');
  selectSkin(location.hash);
  if (!dialog.showModal) return;

  function display(position) {
    index = (position + active.length) % active.length;
    const link = active[index];
    const label = link.getAttribute('aria-label');
    full.src = original.href = link.href;
    full.alt = label;
    dialog.querySelector('strong').textContent = label;
    dialog.querySelector('.viewer-foot span').textContent = (index + 1) + ' / ' + active.length;
  }
  gallery.addEventListener('click', event => {
    const link = event.target.closest('.shot');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    active = [...link.closest('.strip').querySelectorAll('.shot')];
    display(active.indexOf(link));
    dialog.showModal();
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.previous').addEventListener('click', () => display(index - 1));
  dialog.querySelector('.next').addEventListener('click', () => display(index + 1));
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start;
  full.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  full.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) display(index + (dx < 0 ? 1 : -1));
    start = null;
  }, {passive: true});
})();
