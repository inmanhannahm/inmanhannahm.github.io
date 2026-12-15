// Small bits of interactivity. You shouldn't need to edit this.
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // "Download PDF" buttons open the print dialog (choose "Save as PDF")
  document.querySelectorAll('[data-print]').forEach(function (b) {
    b.addEventListener('click', function () { window.print(); });
  });

  // Photo viewer: click any photo on a project page to see it large
  var opens = Array.prototype.slice.call(document.querySelectorAll('.g-open'));
  var box = document.querySelector('.lightbox');
  if (box && opens.length) {
    var cur = 0, bImg = box.querySelector('img'), bCap = box.querySelector('figcaption');
    var show = function (i) {
      cur = (i + opens.length) % opens.length;
      bImg.src = opens[cur].dataset.full; bCap.textContent = opens[cur].dataset.caption || '';
      box.hidden = false; document.body.style.overflow = 'hidden';
    };
    var hide = function () { box.hidden = true; document.body.style.overflow = ''; };
    opens.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
    box.querySelector('.lb-close').addEventListener('click', hide);
    box.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
    box.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) hide(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') hide();
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  }

  // ---------- Projects page ----------
  var list = document.querySelector('.proj-list');
  if (!list) return;

  var rows = Array.prototype.slice.call(list.querySelectorAll('.proj-row'));
  var sections = Array.prototype.slice.call(list.querySelectorAll('.proj-section'));
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var skillSel = document.getElementById('skill-filter');
  var status = document.querySelector('.filter-status');
  var empty = list.querySelector('.empty');
  var state = { cat: 'all', section: '', skill: '' };

  // Read filters from the address bar, e.g. /projects/?skill=FEA or ?section=baja
  var params = new URLSearchParams(location.search);
  if (params.get('skill')) state.skill = params.get('skill');
  if (params.get('section')) state.section = params.get('section');
  if (params.get('cat')) state.cat = params.get('cat');
  if (state.section) {
    var s = list.querySelector('.proj-section[data-section="' + state.section + '"]');
    if (s) state.cat = s.dataset.cat;
  }

  function updateUrl() {
    var p = new URLSearchParams();
    if (state.section) p.set('section', state.section);
    else if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.skill) p.set('skill', state.skill);
    var q = p.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : ''));
  }

  function apply() {
    var shown = 0;
    sections.forEach(function (sec) {
      var okSec = (state.cat === 'all' || sec.dataset.cat === state.cat) &&
                  (!state.section || sec.dataset.section === state.section);
      var visibleInSec = 0;
      sec.querySelectorAll('.proj-row').forEach(function (r) {
        var skills = (r.dataset.skills || '').split('|');
        var ok = okSec && (!state.skill || skills.indexOf(state.skill) !== -1);
        r.hidden = !ok;
        if (ok) visibleInSec++;
      });
      sec.hidden = visibleInSec === 0;
      shown += visibleInSec;
    });
    tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.filter === state.cat); });
    document.querySelectorAll('.subtabs').forEach(function (row) {
      row.hidden = row.dataset.for !== state.cat;
      row.querySelectorAll('.subtab').forEach(function (b) { b.classList.toggle('active', b.dataset.section === state.section); });
    });
    if (skillSel) skillSel.value = state.skill;

    var bits = [];
    if (state.section && !document.querySelector('.subtabs[data-for="' + state.cat + '"]')) {
      var st = list.querySelector('.proj-section[data-section="' + state.section + '"] h2');
      if (st) bits.push('only ' + st.textContent.trim());
    }
    if (state.skill) bits.push('using ' + state.skill);
    if (bits.length) {
      status.hidden = false;
      status.innerHTML = 'Showing ' + shown + ' project' + (shown === 1 ? '' : 's') + ' ' + bits.join(', ') +
        ' · <button class="link-btn" data-clear>Show all</button>';
    } else {
      status.hidden = true;
    }
    empty.hidden = shown !== 0;
    updateUrl();
  }

  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      state.cat = t.dataset.filter; state.section = '';
      apply();
    });
  });
  // Grid / list layout switch (remembered in this browser)
  var vts = Array.prototype.slice.call(document.querySelectorAll('.vt'));
  function setView(v) {
    list.classList.toggle('view-grid', v === 'grid'); list.classList.toggle('view-list', v === 'list');
    vts.forEach(function (b) { b.classList.toggle('active', b.dataset.view === v); });
    try { localStorage.setItem('projView', v); } catch (e) {}
  }
  vts.forEach(function (b) { b.addEventListener('click', function () { setView(b.dataset.view); }); });
  try { var saved = localStorage.getItem('projView'); if (saved) setView(saved); } catch (e) {}

  document.querySelectorAll('.subtab').forEach(function (b) {
    b.addEventListener('click', function () { state.section = b.dataset.section; apply(); });
  });
  if (skillSel) skillSel.addEventListener('change', function () { state.skill = skillSel.value; apply(); });
  document.addEventListener('click', function (e) {
    if (e.target.matches('[data-clear]')) { state = { cat: 'all', section: '', skill: '' }; apply(); }
  });

  apply();
})();
