(function () {
  var group = document.getElementById('svcGroup');
  var toggle = document.getElementById('svcToggle');
  var collapseBtn = document.getElementById('sidebarCollapseBtn');
  var onServices = /services\.html$/.test(location.pathname);

  function sidebarCollapsed() {
    return collapseBtn && collapseBtn.getAttribute('aria-pressed') === 'true';
  }
  function syncCollapsed() {
    if (group) group.classList.toggle('sidebar-is-collapsed', sidebarCollapsed());
  }
  if (collapseBtn) new MutationObserver(syncCollapsed).observe(collapseBtn, { attributes: true, attributeFilter: ['aria-pressed'] });
  syncCollapsed();

  if (toggle && group) {
    toggle.addEventListener('click', function () {
      if (sidebarCollapsed()) { location.href = 'services.html'; return; }
      var open = group.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    if (onServices) {
      group.classList.add('open');
      toggle.classList.add('active');
      toggle.setAttribute('aria-expanded', 'true');
    }
  }

  if (!onServices) return;

  var panels = document.querySelectorAll('.svc-panel');
  var sublinks = document.querySelectorAll('.svc-sublink');
  function show() {
    var id = (location.hash || '#overview').slice(1);
    if (!document.getElementById('panel-' + id)) id = 'overview';
    panels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + id); });
    sublinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === 'services.html#' + id); });
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', show);
  show();

  // single-select pills inside each pill group
  document.querySelectorAll('.svc-pills[data-pills]').forEach(function (g) {
    g.addEventListener('click', function (e) {
      var b = e.target.closest('.svc-pill');
      if (!b) return;
      g.querySelectorAll('.svc-pill').forEach(function (p) { p.classList.remove('selected'); });
      b.classList.add('selected');
    });
  });

  // history tabs
  var tabs = document.querySelectorAll('[data-hist-tab]');
  var rows = document.querySelectorAll('[data-hist-body]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('selected', x === t); });
      rows.forEach(function (r) { r.hidden = r.getAttribute('data-hist-body') !== t.getAttribute('data-hist-tab'); });
    });
  });

  // purchase forms: UI only, nothing is charged or recorded yet
  document.querySelectorAll('.svc-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var pills = f.querySelector('.svc-pills[data-pills]');
      var note = f.parentElement.querySelector('.svc-note');
      if (pills && !pills.querySelector('.selected')) {
        note.textContent = 'Please choose an option first.';
        note.className = 'svc-note warn';
        return;
      }
      note.textContent = 'Purchases aren\u2019t live yet \u2014 nothing was charged and no order was placed.';
      note.className = 'svc-note warn';
    });
  });
})();
