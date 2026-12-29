/* popup viewer + autoplay for video cards */
(function (F) {
  var d = document.createElement('dialog'), list = [], at = 0, sx = 0, sy = 0;
  d.className = 'lb'; d.setAttribute('data-lenis-prevent', ''); d.setAttribute('aria-label', 'Project viewer');
  d.innerHTML = '<button class="lb__x" aria-label="Close">✕</button><button class="lb__p" aria-label="Previous">‹</button><figure><div class="lb__m"></div><figcaption></figcaption></figure><button class="lb__n" aria-label="Next">›</button>';
  document.body.appendChild(d);
  var box = d.querySelector('.lb__m'), cap = d.querySelector('figcaption');
  function show(i) {
    at = (i + list.length) % list.length; var it = list[at], el = document.createElement(it.video ? 'video' : 'img');
    el.src = it.video || it.src; if (it.video) { el.controls = true; el.playsInline = true; el.autoplay = true; }
    box.replaceChildren(el); cap.textContent = it.title || '';
    if (it.video) el.play().catch(function () { el.muted = true; el.play().catch(function () {}); });
    d.querySelector('.lb__p').hidden = d.querySelector('.lb__n').hidden = list.length < 2;
  }
  function open(items, i) { list = items; d.showModal(); document.documentElement.style.overflow = 'hidden'; show(i); }
  d.addEventListener('close', function () { box.replaceChildren(); document.documentElement.style.overflow = ''; });
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.lb__x')) d.close(); else if (e.target.closest('.lb__p')) show(at - 1); else if (e.target.closest('.lb__n')) show(at + 1); });
  d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  function project(id) { var p = F.layout.all().filter(function (x) { return x.id === +id; })[0]; return p && { video: p.video, src: (p.gallery && p.gallery[0]) || p.thumbnail, title: p.title }; }
  function clip(a) { var full = a.dataset.full, t = a.querySelector('strong').textContent; return { video: full, src: a.getAttribute('href'), title: t }; }
  addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; }, true);
  addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('a.pcard, a.vcard, .gphoto, .ring3d__item');
    if (!t || d.contains(t)) return;
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.detail && Math.hypot(e.clientX - sx, e.clientY - sy) > 8) return;
    if (t.matches('.gphoto')) { var g = [].slice.call(document.querySelectorAll('.gphoto')); open(g.map(function (b) { return { src: b.querySelector('img').src }; }), g.indexOf(t)); }
    else if (t.matches('.ring3d__item')) { var src = t.querySelector('img').getAttribute('src'), p = F.layout.all().filter(function (x) { return x.thumbnail === src; })[0]; open([p ? project(p.id) : { src: src }], 0); }
    else if (t.matches('.vcard')) open([clip(t)], 0);
    else { var ids = []; t.closest('.swiper-wrapper, .works-grid, main').querySelectorAll('a.pcard').forEach(function (a) { if (ids.indexOf(a.dataset.id) < 0) ids.push(a.dataset.id); }); open(ids.map(project), ids.indexOf(t.dataset.id)); }
  }, true);
  /* ring items use pointer-events on the figure */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.auto; v.muted = true; v.play().catch(function () {}); } else v.pause(); }); }, { threshold: 0.2 });
  function watch() { document.querySelectorAll('video[data-auto]:not([data-on])').forEach(function (v) { v.dataset.on = 1; io.observe(v); }); }
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true }); watch();
})(window.Folio);
