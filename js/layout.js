/* layout.js — injects the shared header, mobile menu (Bootstrap offcanvas), footer, preloader, cursor and
   3D background hosts so they live in ONE place (edit here, every page updates). */
(function (F) {
  var NAV = [
    ['Home', 'index.html', 'home'], ['About', 'about.html', 'about'], ['Works', 'works.html', 'works'],
    ['AI Videos', 'ai-videos.html', 'ai'], ['Service', 'services.html', 'services'], ['Contact', 'contact.html', 'contact']
  ];
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  F.icons = { arrow: ARROW,
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6m-3-3 3 3 3-3"/></svg>' };

  /* ---------- assets: merge auto-detected folders with portfolio-data.js ---------- */
  var A = window.ASSETS || { photos: [], posters: [], creative: [], aiVideos: [] };
  function pretty(s) { return s.replace(/\.[^.]+$/, '').replace(/^\d+-/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }
  function auto(list, cat, label, base) {
    return (list || []).map(function (f, i) {
      return { id: base + i, title: f.title || pretty(f.src.split('/').pop()), category: cat, label: label, thumbnail: f.thumb || f.src, description: f.description || 'Added from my local ' + label.toLowerCase() + ' folder.',
        gallery: [f.src], video: '', link: '', tools: [], year: '', featured: false, aspect: f.aspect || 0.8, auto: true };
    });
  }
  var ALL = window.PROJECTS.concat(auto(A.posters, 'Graphic Design', 'Poster', 1000), auto(A.creative, 'Creative Works', 'Creative work', 2000));

  F.layout = {
    photos: A.photos || [],
    /* deterministic photo picker: each page gets its own slice of your photos (falls back to the portrait) */
    photo: function (page, i) {
      var P = this.photos, offs = { home: 0, about: 2, services: 8, contact: 12, works: 5, ai: 14 }, fb = 'assets/images/ajmal-portrait.webp';
      if (!P.length) return fb;
      return P[((offs[page] || 0) + (i || 0)) % P.length].src;
    },
    mount: function () {
      var page = document.body.dataset.page, S = window.SITE, year = new Date().getFullYear();
      var nav = NAV.map(function (n) { return '<a href="' + n[1] + '" class="' + (page === n[2] || (page === 'project' && n[2] === 'works') ? 'is-active' : '') + '">' + n[0] + '</a>'; }).join('');
      var mnav = NAV.concat([['Résumé', S.resume, 'pdf']]).map(function (n, i) { return '<li><a href="' + n[1] + '"' + (n[2] === 'pdf' ? ' download' : '') + ' class="' + (page === n[2] ? 'is-active' : '') + '"><small>0' + (i + 1) + '</small>' + n[0] + '</a></li>'; }).join('');
      var soc = S.social.map(function (s) { return '<li><a href="' + s.href + '" target="_blank" rel="noopener noreferrer">' + s.label + ' ↗</a></li>'; }).join('');
      var fnav = NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + n[0] + '</a></li>'; }).join('');
      var html =
        '<a class="skip-link" href="#main">Skip to content</a><div class="scroll-progress" aria-hidden="true"></div>' +
        '<div id="bg3d" aria-hidden="true"></div>' + (S.bgVideo ? '<video id="bg-video" src="' + S.bgVideo + '" autoplay muted loop playsinline aria-hidden="true"></video>' : '') + '<div class="bgfade" aria-hidden="true"></div>' +
        '<header class="header"><a class="logo" href="index.html" aria-label="' + S.short + ' — home" data-cursor="Home">' + S.short + '</a>' +
        '<nav class="main-nav" aria-label="Main">' + nav + '<a class="avail" href="contact.html" data-label="Contact"><i></i>Available</a></nav>' +
        '<button class="burger" data-bs-toggle="offcanvas" data-bs-target="#menu" aria-controls="menu" aria-label="Open menu"><span>Menu</span><b></b></button></header>' +
        '<div class="offcanvas offcanvas-top menu" tabindex="-1" id="menu" aria-label="Menu"><button class="menu__close" data-bs-dismiss="offcanvas" aria-label="Close menu"><span>Close</span> ✕</button>' +
        '<div class="offcanvas-body"><ul>' + mnav + '</ul><div class="menu__foot mono"><span>' + S.email + '</span><span>' + S.location + '</span></div></div></div>' +
        '<button class="fab fab--eye" aria-pressed="true" aria-label="Toggle colour on the portrait" data-cursor="Colour">' + F.icons.eye + '</button>' +
        '<a class="fab fab--pdf" href="' + S.resume + '" download aria-label="Download résumé (PDF)" data-cursor="CV">' + F.icons.pdf + '</a>' +
        '<div class="transition" aria-hidden="true"><div></div><div></div><p></p></div>' +
        '<div class="cursor" aria-hidden="true"><span></span></div><div class="cursor-dot" aria-hidden="true"></div>';
      if (!document.documentElement.classList.contains('is-nav')) {
        html += '<div class="preloader" role="status" aria-label="Loading"><div class="preloader__top mono"><span>' + S.name + '</span><span>Portfolio ' + year + '</span></div>' +
          '<div><div class="preloader__word"><span>' + S.short.toLowerCase() + '<b class="accent">®</b></span></div><p class="preloader__count">00</p></div><div class="preloader__bar"></div></div>';
      }
      document.body.insertAdjacentHTML('afterbegin', html);
      var footer =
        '<footer class="footer"><div class="container"><a class="footer__cta" href="contact.html" data-cursor="Talk"><span class="eyebrow">Have a project?</span>' +
        '<span class="display h-lg">let’s work <span class="outline">together</span><span class="accent">.</span></span></a>' +
        '<div class="row footer__grid g-4"><div class="col-6 col-lg-3"><h4>Contact</h4><ul><li><a href="mailto:' + S.email + '">' + S.email + '</a></li><li><a href="tel:' + S.phone.replace(/\s/g, '') + '">' + S.phone + '</a></li><li>' + S.location + '</li></ul></div>' +
        '<div class="col-6 col-lg-3"><h4>Pages</h4><ul>' + fnav + '</ul></div><div class="col-6 col-lg-3"><h4>Social</h4><ul>' + soc + '</ul></div>' +
        '<div class="col-6 col-lg-3"><h4>Résumé</h4><ul><li><a href="' + S.resume + '" download>Download PDF ↓</a></li><li><a href="' + S.whatsapp + '" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></li></ul></div></div>' +
        '<div class="footer__bar mono"><span>© ' + year + ' ' + S.name + '</span><span>Designed &amp; developed by Ajmal</span></div></div>' +
        '<div class="footer__word" aria-hidden="true">' + S.short.toLowerCase() + '®</div></footer>';
      document.body.insertAdjacentHTML('beforeend', footer);
    },
    /* shared card markup used by Home carousel and Works grid */
    card: function (p, i, extra) {
      var n = String(i + 1).padStart(2, '0');
      return '<a class="pcard" href="project.html?id=' + p.id + '" data-cursor="View" data-id="' + p.id + '" data-tilt' + (extra || '') + '>' +
        '<div class="pcard__media"><span class="pcard__num">' + n + '</span>' + (p.video ? '<video muted loop playsinline preload="none" data-auto="' + p.video.replace('.mp4', '-p.mp4') + '" poster="' + p.thumbnail + '"></video>' : '') + '<img' + (p.video ? ' hidden' : '') + ' src="' + p.thumbnail + '" alt="' + p.title.replace(/"/g, '&quot;') + ' — ' + p.category + '" loading="lazy" decoding="async"></div>' +
        '<div class="pcard__meta"><h3 class="pcard__title">' + p.title + '</h3><span class="pcard__cat">' + p.category + '</span></div></a>';
    },
    all: function () { return ALL; },
    visible: function () { return ALL.filter(function (p) { return !p.hidden; }); }
  };
})(window.Folio);
