/* project-detail.js — one reusable page (project.html?id=N) renders ANY project from portfolio-data.js */
(function (F) {
  F.pages.project = {
    render: function () {
      var all = F.layout.visible(), id = parseInt(new URLSearchParams(location.search).get('id'), 10);
      var i = all.findIndex(function (p) { return p.id === id; }), root = document.getElementById('project-root');
      if (i < 0) {
        document.title = 'Project not found — Ajmal';
        root.innerHTML = '<section class="container pd-notfound"><div><p class="eyebrow">404</p><h1 class="display h-lg">Project not found</h1><p class="lead">That project doesn’t exist (yet).</p><a class="cta" href="works.html" data-label="Works">Back to works</a></div></section>';
        return;
      }
      var p = all[i], next = all[(i + 1) % all.length], gal = p.gallery && p.gallery.length ? p.gallery : [p.thumbnail];
      document.title = p.title + ' — Ajmal';
      var md = document.querySelector('meta[name="description"]'); if (md) md.content = p.description.slice(0, 155);
      var link = p.link ? '<a class="cta cta--solid magnetic" href="' + p.link + '" target="_blank" rel="noopener noreferrer">' + (p.category === 'AI Videos' ? 'Watch project' : 'Visit project') + ' ' + F.icons.arrow + '</a>' : '';
      var video = p.video ? '<div class="pd-video"><video controls preload="metadata" playsinline poster="' + gal[0] + '"><source src="' + p.video + '"></video></div>' : '';
      root.innerHTML =
        '<section class="container pd-hero"><p class="eyebrow">' + p.category + '</p><h1 class="display h-lg" data-split data-now>' + p.title + '</h1>' +
        '<div class="pd-meta"><div><b>Category</b><span>' + p.label + '</span></div><div><b>Year</b><span>' + (p.year || '—') + '</span></div><div><b>Role</b><span>Design</span></div><div><b>Project</b><span>' + String(i + 1).padStart(2, '0') + ' / ' + String(all.length).padStart(2, '0') + '</span></div></div>' +
        '<div class="pd-cover img-reveal"><img src="' + gal[0] + '" alt="' + p.title + ' — cover"></div></section>' +
        '<section class="container pd-body"><div><h2 class="h-sm" data-reveal>About this project</h2><div class="pd-tools" data-reveal>' + p.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div></div>' +
        '<div><p class="lead" data-reveal>' + p.description + '</p><div style="margin-top:30px" data-reveal>' + link + '</div></div></section>' +
        (gal.length > 1 || video ? '<section class="container"><div class="pd-gallery">' + gal.slice(1).map(function (g, k) { return '<figure data-reveal><img src="' + g + '" alt="' + p.title + ' — image ' + (k + 2) + '" loading="lazy"></figure>'; }).join('') + '</div>' + video + '</section>' : '') +
        '<a class="pd-next" href="project.html?id=' + next.id + '" data-cursor="Next" data-label="Next"><span class="eyebrow">Next project</span><span class="display h-lg">' + next.title.split('—')[0].trim() + '</span></a>';
    },
    enter: function () {}
  };
})(window.Folio);
