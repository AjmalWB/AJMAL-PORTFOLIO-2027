/* preloader.js — first-visit loader (counter + wordmark). Skipped when arriving via a page transition. */
(function (F) {
  F.preloader = {
    run: function () {
      var el = document.querySelector('.preloader');
      if (!el || document.documentElement.classList.contains('is-nav')) { F.smooth.start(); return F.nav.arrive(); }
      F.smooth.stop();
      return new Promise(function (resolve) {
        var count = el.querySelector('.preloader__count'), bar = el.querySelector('.preloader__bar'), word = el.querySelector('.preloader__word span');
        var o = { v: 0 }, fast = F.reduced;
        gsap.from(word, { yPercent: 110, duration: 1, ease: 'power4.out' });
        gsap.to(o, { v: 100, duration: fast ? 0.2 : 1.8, ease: 'power2.inOut', onUpdate: function () {
          count.textContent = String(Math.round(o.v)).padStart(2, '0'); bar.style.transform = 'scaleX(' + o.v / 100 + ')'; },
          onComplete: function () {
            Promise.all([document.fonts.ready, new Promise(function (r) { if (document.readyState === 'complete') r(); else addEventListener('load', r); })]).then(function () {
              gsap.timeline({ onComplete: function () { el.remove(); F.smooth.start(); resolve(); } })
                .to([count, word], { yPercent: -110, duration: 0.6, ease: 'power3.in', stagger: 0.05 })
                .to(el, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.1');
            });
          } });
      });
    }
  };
})(window.Folio);
