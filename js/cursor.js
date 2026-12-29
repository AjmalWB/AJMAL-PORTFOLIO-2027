/* cursor.js — custom cursor. Add data-cursor="Label" to any element for a labelled state. */
(function (F) {
  F.cursor = {
    init: function () {
      if (window.matchMedia('(hover: none), (pointer: coarse)').matches || F.reduced) return;
      var ring = document.querySelector('.cursor'), dot = document.querySelector('.cursor-dot'), lab = ring.querySelector('span');
      document.documentElement.classList.add('has-cursor');
      var x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
      addEventListener('pointermove', function (e) {
        x = e.clientX; y = e.clientY; dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        var t = e.target.closest && e.target.closest('[data-cursor],a,button,input,select,textarea,.swiper');
        var label = t && t.dataset ? t.dataset.cursor : '';
        ring.classList.toggle('is-link', !!t && !label);
        ring.classList.toggle('is-view', !!label);
        lab.textContent = label || '';
      }, { passive: true });
      gsap.ticker.add(function () { rx += (x - rx) * 0.18; ry += (y - ry) * 0.18; ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)'; });
    }
  };
})(window.Folio);
