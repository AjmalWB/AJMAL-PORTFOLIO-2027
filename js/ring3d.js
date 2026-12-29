/* ring3d.js — a rotating 3D cylinder gallery. Rotation is driven by scroll (scrubbed) + slow auto-spin + drag.
   F.ring3d(hostElement, [{src, title}], { radius?: px }) */
(function (F) {
  F.ring3d = function (host, items, opt) {
    if (!host || !items.length) return;
    opt = opt || {};
    while (items.length < 10) items = items.concat(items);
    host.innerHTML = '<div class="ring3d__stage"><div class="ring3d__ring">' + items.map(function (it, i) {
      return '<figure class="ring3d__item" style="--i:' + i + '"><img src="' + it.src + '" alt="' + (it.title || 'Photo ' + (i + 1)).replace(/"/g, '&quot;') + '" loading="lazy" draggable="false"></figure>'; }).join('') + '</div></div>';
    var ring = host.querySelector('.ring3d__ring'), n = items.length, st = { scroll: 0, drag: 0, auto: 0 }, down = false, lx = 0;
    function layout() {
      var w = host.clientWidth, iw = Math.min(260, Math.max(130, w * 0.22)), R = Math.max(iw * 1.7, (iw * 1.12) / (2 * Math.tan(Math.PI / n)));
      host.style.setProperty('--n', n); host.style.setProperty('--iw', iw + 'px'); host.style.setProperty('--R', R + 'px');
    }
    layout(); addEventListener('resize', layout);
    function apply() { ring.style.transform = 'translateZ(calc(var(--R) * -1)) rotateY(' + (st.scroll + st.drag + st.auto) + 'deg)'; }
    if (!F.reduced) {
      gsap.to(st, { scroll: 300, ease: 'none', onUpdate: apply, scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      gsap.ticker.add(function () { if (!down) { st.auto += 0.04; apply(); } });
    }
    apply();
    host.addEventListener('pointerdown', function (e) { down = true; lx = e.clientX; });
    addEventListener('pointerup', function () { down = false; });
    addEventListener('pointermove', function (e) { if (!down) return; st.drag += (e.clientX - lx) * 0.3; lx = e.clientX; apply(); });
  };
})(window.Folio);
