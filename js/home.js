/* home.js — Home page */
(function (F) {
  F.pages.home = {
    render: function () {
      var S = window.SERVICES, P = window.PROFILE, all = F.layout.visible();
      F.sliders.initFeatured();
      F.sliders.initAI('.aihome');
      document.getElementById('home-services').innerHTML = S.map(function (s) {
        return '<li data-3d="up"><a href="services.html#s' + s.n + '" data-peek="' + s.category + '" data-label="Services"><small>' + s.n + '</small><span class="t">' + s.title.toLowerCase() + '</span><span class="a">' + s.points[0] + '</span></a></li>';
      }).join('');
      document.getElementById('home-skills').innerHTML = P.skills.map(function (s, i) { return '<li data-reveal><small>' + String(i + 1).padStart(2, '0') + '</small>' + s + '</li>'; }).join('');
      document.getElementById('home-software').innerHTML = P.software.map(function (s, i) { return '<span data-depth="' + (0.2 + (i % 4) * 0.15).toFixed(2) + '">' + s + '</span>'; }).join('');
      document.getElementById('stat-projects').dataset.count = all.length;
      document.getElementById('stat-services').dataset.count = S.length;
      var ringItems = all.filter(function (p) { return p.category !== 'AI Videos' && p.id >= 5000; }).filter(function (p, i) { return i % 7 === 0; }).slice(0, 12).map(function (p) { return { src: p.thumbnail, title: p.title }; });
      F.ring3d(document.getElementById('home-ring'), ringItems);
      this.peek(all);
      var t = ['UI/UX Design', 'Graphic Design', 'Web Design', 'Video Editing', 'Motion Graphics', 'AI Video', 'Branding', 'Digital Marketing'];
      var h = t.map(function (x) { return '<span>' + x + ' <em>✦</em></span>'; }).join('');
      document.getElementById('home-marquee').innerHTML = h + h;
      F.three.init(document.getElementById('hero-canvas'));
    },
    peek: function (all) {
      if (window.matchMedia('(hover: none)').matches) return;
      var box = document.querySelector('.slist__peek'), img = box.querySelector('img');
      var xt = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3' }), yt = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3' });
      addEventListener('pointermove', function (e) { xt(e.clientX + 30); yt(e.clientY - 150); });
      document.querySelectorAll('#home-services a').forEach(function (a) {
        a.addEventListener('mouseenter', function () { var p = all.filter(function (x) { return x.category === a.dataset.peek; })[0] || all[0]; img.src = p.thumbnail; gsap.to(box, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }); });
        a.addEventListener('mouseleave', function () { gsap.to(box, { opacity: 0, scale: 0.8, duration: 0.4 }); });
      });
    },
    enter: function () {
      F.three.start();
      if (F.reduced) return;
      gsap.from('.hero__word i', { yPercent: 105, duration: 1.5, ease: 'power4.out' });
      gsap.from('.hero__ui .fx', { opacity: 0, y: 30, duration: 1.1, ease: 'power3.out', stagger: 0.1, delay: 0.5 });
      gsap.to('.hero__word', { xPercent: -10, yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }
  };
})(window.Folio);
