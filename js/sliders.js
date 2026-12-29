/* sliders.js — 3D coverflow carousels (Swiper) for Home: featured works + AI videos */
(function (F) {
  function coverflow(sel, extra) {
    if (typeof Swiper === 'undefined' || !document.querySelector(sel)) return;
    var o = { effect: 'coverflow', grabCursor: true, centeredSlides: true, slidesPerView: 'auto', loop: true, loopAdditionalSlides: 3, speed: 800, keyboard: { enabled: true },
      coverflowEffect: { rotate: 42, stretch: 0, depth: 260, modifier: 1, scale: 0.92, slideShadows: false },
      autoplay: F.reduced ? false : { delay: 3600, disableOnInteraction: false, pauseOnMouseEnter: true }, pagination: { el: sel + ' .swiper-pagination', clickable: true } };
    for (var k in extra) o[k] = extra[k];
    return new Swiper(sel + ' .swiper', o);
  }
  F.sliders = {
    initFeatured: function () {
      var wrap = document.getElementById('featured-slides'); if (!wrap) return;
      var list = F.layout.visible().filter(function (p) { return p.featured && p.category !== 'AI Videos'; });
      if (list.length < 5) list = F.layout.visible().filter(function (p) { return p.category !== 'AI Videos'; }).slice(0, 10);
      wrap.innerHTML = list.map(function (p, i) { return '<div class="swiper-slide">' + F.layout.card(p, i) + '</div>'; }).join('');
      coverflow('.featured', { navigation: { prevEl: '.featured__prev', nextEl: '.featured__next' } });
    },
    initAI: function (sel) {
      var wrap = document.querySelector(sel + ' .swiper-wrapper'); if (!wrap) return;
      var l = F.aiVideos.list(); wrap.innerHTML = l.map(function (v, i) { return '<div class="swiper-slide">' + F.aiVideos.card(v, i) + '</div>'; }).join('');
      coverflow(sel, { loop: l.length > 4, navigation: { prevEl: sel + ' .nav-prev', nextEl: sel + ' .nav-next' } });
      F.aiVideos.activate(document.querySelector(sel));
    }
  };
})(window.Folio);
