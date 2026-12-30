/* A4 specimens: switcher in the hero and enlarged view.
 * Both hero sheets are stacked in one grid cell, so switching never moves the page.
 * The selected sheet is kept in the URL (?sheet=...).
 * Without JS the first sheet shows and gallery links open the image file. */
(function () {
  'use strict';

  const all = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* Switcher */
  const sheets = all('[data-sheet]');
  const buttons = all('[data-specimen]');

  function show(id) {
    sheets.forEach(function (img) {
      img.toggleAttribute('data-hidden', img.getAttribute('data-sheet') !== id);
    });
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-specimen') === id ? 'true' : 'false');
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-specimen');
      show(id);
      const url = new URL(window.location.href);
      url.searchParams.set('sheet', id);
      window.history.replaceState(null, '', url.toString());
    });
  });

  const requested = new URLSearchParams(window.location.search).get('sheet');
  if (sheets.some(function (img) { return img.getAttribute('data-sheet') === requested; })) {
    show(requested);
  }

  /* Enlarged view: the sheet at its full 640px width, scrollable on small screens */
  let dialog = null;

  function build() {
    dialog = document.createElement('dialog');
    dialog.className = 'zoom';
    dialog.innerHTML =
      '<div class="zoom-bar"><strong></strong><button type="button" class="btn btn-small"></button></div>' +
      '<div class="zoom-view" tabindex="0"><img alt=""></div>';
    dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
    document.body.appendChild(dialog);
  }

  function zoom(img, title) {
    if (!dialog) build();
    const big = dialog.querySelector('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    big.width = Number(img.getAttribute('width'));
    big.height = Number(img.getAttribute('height'));
    dialog.querySelector('strong').textContent = title;
    dialog.querySelector('button').textContent = document.documentElement.lang === 'en' ? 'Close' : '閉じる';
    dialog.setAttribute('aria-label', title);
    dialog.showModal();
    dialog.querySelector('.zoom-view').scrollTo(0, 0);
  }

  all('[data-zoom-current]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const img = sheets.find(function (el) { return !el.hasAttribute('data-hidden'); });
      const label = buttons.find(function (el) { return el.getAttribute('aria-pressed') === 'true'; });
      zoom(img, label.textContent);
    });
  });

  all('a[data-zoom]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      zoom(link.querySelector('img'), link.querySelector('strong').textContent);
    });
  });
}());
