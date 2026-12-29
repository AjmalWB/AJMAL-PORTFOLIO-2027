/* smooth-scroll.js — Lenis + GSAP ScrollTrigger wiring */
(function (F) {
  F.smooth = {
    lenis: null,
    init: function () {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      F.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (F.reduced || typeof Lenis === 'undefined') return;
      var l = this.lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { l.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    },
    stop: function () { if (this.lenis) this.lenis.stop(); document.body.classList.add('is-loading'); },
    start: function () { if (this.lenis) this.lenis.start(); document.body.classList.remove('is-loading'); },
    to: function (t, o) { if (this.lenis) this.lenis.scrollTo(t, o || { duration: 1.4 }); else if (typeof t === 'number') window.scrollTo(0, t); else t.scrollIntoView(); }
  };
})(window.Folio);
