/* navigation.js — Bootstrap offcanvas menu, header state, scroll progress, page transitions */
(function (F) {
  var busy = false;
  F.nav = {
    init: function () {
      var el = document.getElementById('menu'), items = el.querySelectorAll('li a');
      el.addEventListener('shown.bs.offcanvas', function () { gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'power4.out', stagger: 0.06 }); });
      el.addEventListener('show.bs.offcanvas', function () { F.smooth.stop(); });
      el.addEventListener('hidden.bs.offcanvas', function () { F.smooth.start(); });

      var bar = document.querySelector('.scroll-progress'), head = document.querySelector('.header');
      ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) { bar.style.transform = 'scaleX(' + s.progress + ')'; head.classList.toggle('is-solid', window.scrollY > 40); } });

      document.addEventListener('click', function (e) {
        var a = e.target.closest('a'); if (!a) return;
        var h = a.getAttribute('href');
        if (!h || /^(https?:|mailto:|tel:|#|javascript:)/.test(h) || a.target === '_blank' || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault(); if (busy) return; busy = true;
        F.nav.leave(h, a.dataset.label || a.textContent.trim().replace(/^\d+/, '').slice(0, 24));
      });
      addEventListener('pageshow', function (e) { if (e.persisted) busy = false; });

      /* eye button: toggles full colour on the hero portrait (default: black & white with a colour flashlight) */
      var eye = document.querySelector('.fab--eye'); F.colorMode = 'color';
      eye.setAttribute('aria-pressed', 'false'); eye.classList.add('is-off');
      eye.addEventListener('click', function () { var on = F.colorMode !== 'color'; F.colorMode = on ? 'color' : 'flash'; eye.setAttribute('aria-pressed', on); eye.classList.toggle('is-off', !on); });
    },
    leave: function (href, label) {
      try { sessionStorage.setItem('folio-nav', '1'); } catch (e) {}
      var off = bootstrap.Offcanvas.getInstance(document.getElementById('menu')); if (off) off.hide();
      if (F.reduced) { location.href = href; return; }
      var p = document.querySelector('.transition p'); p.textContent = (label || '').toLowerCase();
      var d = document.querySelectorAll('.transition div');
      gsap.timeline({ onComplete: function () { location.href = href; } })
        .set(d, { yPercent: 0 }).fromTo(d[0], { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' })
        .fromTo(d[1], { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' }, '-=0.55')
        .fromTo(p, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3');
    },
    arrive: function () {
      var d = document.querySelectorAll('.transition div');
      try { sessionStorage.removeItem('folio-nav'); } catch (e) {}
      if (F.reduced) { gsap.set(d, { yPercent: 100 }); return Promise.resolve(); }
      return new Promise(function (res) {
        gsap.set(d, { yPercent: 0 });
        gsap.timeline({ onComplete: res })
          .to(d[1], { yPercent: -100, duration: 0.8, ease: 'power4.inOut', delay: 0.1 })
          .to(d[0], { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.62');
      });
    }
  };
})(window.Folio);
