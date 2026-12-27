(function () {
  'use strict';

  /* ---------- studio hours, Asia/Kolkata ---------- */
  var HOURS = { 0: null, 1: null, 2: [[11, 0], [19, 0]], 3: [[11, 0], [19, 0]], 4: [[11, 0], [19, 0]], 5: [[11, 0], [19, 0]], 6: [[11, 0], [18, 0]] };
  var NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function nowIST() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    var d = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: d[o.weekday], mins: (parseInt(o.hour, 10) % 24) * 60 + parseInt(o.minute, 10) };
  }
  function clock(m) { var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 === 0 ? 12 : h % 12; return h12 + (mm ? ':' + (mm < 10 ? '0' + mm : mm) : '') + ' ' + (h < 12 ? 'am' : 'pm'); }

  var t = nowIST(), today = HOURS[t.day], line;
  if (today && t.mins >= today[0][0] * 60 + today[0][1] && t.mins < today[1][0] * 60 + today[1][1]) {
    line = 'Open now · till ' + clock(today[1][0] * 60 + today[1][1]);
  } else if (today && t.mins < today[0][0] * 60 + today[0][1]) {
    line = 'Opens ' + clock(today[0][0] * 60 + today[0][1]) + ' today';
  } else {
    var n = (t.day + 1) % 7, guard = 0;
    while ((!HOURS[n] || HOURS[n].length === 0) && guard < 8) { n = (n + 1) % 7; guard++; }
    line = 'Closed · opens ' + clock(HOURS[n][0][0] * 60 + HOURS[n][0][1]) + ' ' + NAMES[n];
  }
  document.querySelectorAll('[data-open-line]').forEach(function (el) { el.textContent = line; });
  var row = document.querySelector('.hours tr[data-day="' + t.day + '"]');
  if (row) row.setAttribute('data-today', 'true');

  /* ---------- drawer ---------- */
  var drawer = document.querySelector('[data-drawer]'), scrim = document.querySelector('[data-scrim]'),
      burger = document.querySelector('[data-burger]'), closeBtn = document.querySelector('[data-close]');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.setAttribute('data-open', open ? 'true' : 'false');
    if (scrim) scrim.setAttribute('data-open', open ? 'true' : 'false');
    if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger) burger.addEventListener('click', function () { setDrawer(drawer.getAttribute('data-open') !== 'true'); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (scrim) scrim.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

  /* ---------- reveal ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  /* ---------- concept demo: forms do not send ---------- */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || form.tagName !== 'FORM') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var note = form.querySelector('.concept-note');
    if (!note) {
      note = document.createElement('div');
      note.className = 'concept-note';
      note.setAttribute('role', 'status');
      note.innerHTML = '<strong>This is a concept demo.</strong> The form is not connected and nothing is sent. ' +
        'If you want a site like this for your business, <a href="https://jdstudios-pages.github.io/" target="_blank" rel="noopener">talk to JD Studios \u2197</a>.';
      form.appendChild(note);
    }
    note.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, true);
})();
