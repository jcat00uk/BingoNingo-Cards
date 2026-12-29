// The picture guide (how-to comic) as a popup, opened from How it works. Loaded only when it is asked for.
// panels.js and the pictures are made by project-notes/comic/site.mjs: change the comic there, not here.
window.PictureGuide = (function () {
  'use strict';
  var box, track, slides, tabs, no, prev, next, want = 0, settle, whenClosed;
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  var left = function (i) { return slides[i].offsetLeft - slides[0].offsetLeft; };
  var perView = function () { return Math.max(1, Math.floor((track.clientWidth - 22) / left(1))); };
  var last = function () { return slides.length - perView(); };   // the furthest panel that can be first in view

  function mark(i) {
    var n = perView();
    no.textContent = (n > 1 ? (i + 1) + '–' + Math.min(slides.length, i + n) : i + 1) + ' of ' + slides.length;
    prev.disabled = i <= 0; next.disabled = i >= last();
    tabs.forEach(function (t) {
      var on = t.dataset.go === slides[i].dataset.ch;
      if (on && t.getAttribute('aria-current') !== 'true') t.parentNode.scrollLeft = t.offsetLeft - t.parentNode.offsetLeft - 20;
      t.setAttribute('aria-current', on);
    });
  }
  function go(i, jump) {
    want = Math.max(0, Math.min(last(), i));
    track.scrollTo({ left: left(want), behavior: jump || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    mark(want);
  }
  function build() {
    var P = window.GUIDE_PANELS, names = [];
    P.forEach(function (p) { if (names.indexOf(p.ch) < 0) names.push(p.ch); });
    box = el('dialog', 'guide'); box.setAttribute('aria-label', 'Picture guide');
    var top = el('div', 'guide-top'), tabRow = el('div', 'guide-tabs'), shut = el('button', 'guide-x', '✕'), end = el('div', 'guide-end');
    shut.setAttribute('aria-label', 'Close');
    tabs = names.map(function (n) { var b = el('button', '', n); b.dataset.go = n; b.addEventListener('click', function () { go(P.findIndex(function (p) { return p.ch === n; })); }); tabRow.appendChild(b); return b; });
    track = el('div', 'guide-track'); track.tabIndex = 0;
    slides = P.map(function (p, i) {
      var f = el('figure', '', '<img src="guide/' + p.img + '" width="560" height="504" alt=""' + (i > 2 ? ' loading="lazy"' : '') + '><figcaption>' +
        p.cap.map(function (c) { return '<p class="' + c[0] + '"><b>' + c[1] + '</b><span>' + c[2] + '</span></p>'; }).join('') + '</figcaption>');
      f.firstChild.alt = p.alt; f.dataset.ch = p.ch; track.appendChild(f); return f;
    });
    prev = el('button', '', '‹ Back'); no = el('span'); next = el('button', '', 'Next ›'); no.setAttribute('aria-live', 'polite');
    top.append(tabRow, shut); end.append(prev, no, next); box.append(top, track, end);
    box.querySelectorAll('button').forEach(function (b) { b.type = 'button'; });
    document.body.appendChild(box);
    shut.addEventListener('click', close);
    prev.addEventListener('click', function () { go(want - perView()); });
    next.addEventListener('click', function () { go(want + perView()); });
    box.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(want + d); } });
    box.addEventListener('close', function () { if (whenClosed) whenClosed(); });
    track.addEventListener('scroll', function () {                // swiped by hand
      clearTimeout(settle);
      settle = setTimeout(function () {
        if (!box.open) return;
        var best = 0; slides.forEach(function (s, i) { if (Math.abs(left(i) - track.scrollLeft) < Math.abs(left(best) - track.scrollLeft)) best = i; });
        want = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2 ? last() : Math.min(best, last()); mark(want);
      }, 120);
    });
    window.addEventListener('resize', function () { if (box.open) go(want, true); });
  }
  function close() { if (box && box.open) box.close(); }
  return {
    /** Opens at the panel it was left on. closed: called when it shuts. */
    open: function (closed) { if (!box) build(); whenClosed = closed; box.showModal(); go(want, true); track.focus(); },
    close: close
  };
})();
