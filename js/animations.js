/* animations.js — reusable GSAP/ScrollTrigger effects driven by data-attributes:
   data-split            → text split into masked lines that slide up on scroll
   data-reveal           → fade + rise (data-delay="0.2" optional)
   .img-reveal           → clip-path image reveal with inner zoom
   data-parallax="0.15"  → vertical parallax (strength)
   .magnetic             → button follows the cursor
   data-count="123"      → number counts up                                         */
(function (F) {
  F.animations = {
    init: function () {
      var rm = F.reduced;
      document.querySelectorAll('[data-split]').forEach(function (el) {
        if (rm) { el.style.visibility = 'visible'; return; }
        var s = SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, onSplit: function (self) {
          gsap.set(el, { visibility: 'visible' });
          var tween = gsap.from(self.lines, { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: 0.09,
            scrollTrigger: el.hasAttribute('data-now') ? null : { trigger: el, start: 'top 88%', once: true } });
          return tween;
        } });
      });
      if (rm) return;
      /* 3D scroll entry: elements swing in from depth, scrubbed to the scroll position.
         data-3d="up|left|right|flip" */
      document.querySelectorAll('[data-3d]').forEach(function (el) {
        var d = el.dataset['3d'] || 'up', from = { rotateX: d === 'flip' ? -75 : 34, rotateY: d === 'left' ? -38 : d === 'right' ? 38 : 0, z: -240, y: 80, opacity: 0, transformPerspective: 1000, transformOrigin: '50% 100%' };
        gsap.fromTo(el, from, { rotateX: 0, rotateY: 0, z: 0, y: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 102%', end: 'top 62%', scrub: 0.6 } });
      });
      /* hover tilt for any [data-tilt] (event delegation, works for dynamically created cards) */
      if (!window.matchMedia('(hover: none)').matches) {
        var cur = null;
        var reset = function (el) { gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.8, ease: 'power3.out', overwrite: 'auto' }); };
        document.addEventListener('pointermove', function (e) {
          var t = e.target.closest && e.target.closest('[data-tilt]');
          if (cur && cur !== t) { reset(cur); cur = null; }
          if (!t) return; cur = t;
          var r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(t, { rotateX: -py * 14, rotateY: px * 16, transformPerspective: 900, duration: 0.5, ease: 'power2.out', overwrite: 'auto' });
        }, { passive: true });
      }
      /* mouse-parallax depth layers: [data-depth="0.3"] children of .depth-scene */
      document.querySelectorAll('.depth-scene').forEach(function (sc) {
        var layers = sc.querySelectorAll('[data-depth]');
        sc.addEventListener('pointermove', function (e) { var r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach(function (l) { var k = parseFloat(l.dataset.depth); gsap.to(l, { x: x * 80 * k, y: y * 60 * k, rotateY: x * 18 * k, rotateX: -y * 14 * k, duration: 0.8, ease: 'power3.out', transformPerspective: 800 }); }); });
      });
      ScrollTrigger.batch('[data-reveal]', { start: 'top 90%', once: true,
        onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true }); } });
      document.querySelectorAll('.img-reveal').forEach(function (el) {
        var img = el.querySelector('img');
        gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
          .to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut' })
          .to(img, { scale: 1, duration: 1.6, ease: 'power3.out' }, 0);
      });
      document.querySelectorAll('[data-parallax]').forEach(function (el) {
        var k = parseFloat(el.dataset.parallax) || 0.12;
        gsap.fromTo(el, { yPercent: -k * 100 }, { yPercent: k * 100, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
      document.querySelectorAll('[data-count]').forEach(function (el) {
        var o = { v: 0 }, t = parseInt(el.dataset.count, 10);
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: function () {
          gsap.to(o, { v: t, duration: 1.6, ease: 'power3.out', onUpdate: function () { el.textContent = Math.round(o.v) + (el.dataset.suffix || ''); } }); } });
      });
      if (!window.matchMedia('(hover: none)').matches) {
        document.querySelectorAll('.magnetic').forEach(function (el) {
          var xt = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' }), yt = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
          el.addEventListener('pointermove', function (e) { var r = el.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * 0.35); yt((e.clientY - r.top - r.height / 2) * 0.35); });
          el.addEventListener('pointerleave', function () { xt(0); yt(0); });
        });
      }
      ScrollTrigger.refresh();
    }
  };
})(window.Folio);
