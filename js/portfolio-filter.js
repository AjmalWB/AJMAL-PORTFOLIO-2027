/* portfolio-filter.js — builds the Works grid + category filters from portfolio-data.js */
(function (F) {
  F.pages.works = {
    render: function () {
      var grid = document.getElementById('works-grid'), bar = document.getElementById('filters'), count = document.getElementById('works-count');
      var all = F.layout.visible(), cur = decodeURIComponent((location.hash || '').slice(1)) || 'All Works';
      var cats = window.CATEGORIES.filter(function (c) { return all.some(function (p) { return p.category === c; }); });
      if (cats.indexOf(cur) < 0) cur = 'All Works';
      function cta(c) { var n = c === 'All Works' ? all.length : all.filter(function (p) { return p.category === c; }).length; return '<button type="button" data-f="' + c + '" class="' + (c === cur ? 'is-active' : '') + '" aria-pressed="' + (c === cur) + '">' + c + '<sup>' + n + '</sup></button>'; }
      bar.innerHTML = ['All Works'].concat(cats).map(cta).join('');
      count.textContent = all.length;
      function show(c, animate) {
        cur = c; var list = c === 'All Works' ? all : all.filter(function (p) { return p.category === c; });
        grid.innerHTML = list.map(function (p, i) { return F.layout.card(p, i, ' style="--ar:' + (Math.min(1.5, Math.max(0.6, p.aspect || 0.8))).toFixed(3) + '"'); }).join('') || '<p class="works-empty">No projects in this category yet.</p>';
        bar.querySelectorAll('button').forEach(function (b) { var on = b.dataset.f === c; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on); });
        if (animate && !F.reduced) gsap.fromTo(grid.children, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.045, clearProps: 'transform,opacity' });
        try { history.replaceState(null, '', c === 'All Works' ? location.pathname : '#' + encodeURIComponent(c)); } catch (e) {}
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      }
      bar.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.dataset.f, true); });
      show(cur, false);
    }
  };
})(window.Folio);
