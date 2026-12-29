/* services.js — Services page: one presentation per service, with a related work as visual */
(function (F) {
  F.pages.services = {
    render: function () {
      var all = F.layout.visible(), root = document.getElementById('services-list');
      root.innerHTML = window.SERVICES.map(function (s) {
        var p = all.filter(function (x) { return x.category === s.category; })[0];
        var vis = p ? '<a class="svc__vis" href="project.html?id=' + p.id + '" data-cursor="View"><span class="tag mono">Related work</span><img data-parallax="0.06" src="' + p.thumbnail + '" alt="' + p.title + '" loading="lazy"></a>'
          : '<div class="svc__vis svc__vis--none" aria-hidden="true"><span>' + s.n + '</span></div>';
        var cta = p ? '<a class="cta magnetic" href="works.html#' + encodeURIComponent(s.category) + '" data-label="Works">See ' + s.category + ' ' + F.icons.arrow + '</a>' : '<a class="cta magnetic" href="contact.html" data-label="Contact">Discuss a project ' + F.icons.arrow + '</a>';
        return '<article class="svc" id="s' + s.n + '"><div class="container svc__grid"><span class="svc__n">' + s.n + ' / 10</span>' +
          '<div class="svc__body"><h2 class="display h-md" data-split>' + s.title.toLowerCase() + '</h2><p class="lead" data-reveal>' + s.text + '</p>' +
          '<ul data-reveal>' + s.points.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
          '<div class="svc__tools" data-reveal>' + s.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' + cta + '</div>' + vis + '</div></article>';
      }).join('');
      var ph = F.layout.photos, ring = ph.length >= 4 ? ph.slice(2, 16).map(function (x) { return x; }) : all.filter(function (p) { return p.category !== 'AI Videos'; }).slice(0, 12).map(function (p) { return { src: p.thumbnail, title: p.title }; });
      F.ring3d(document.getElementById('svc-ring'), ring);
    },
    enter: function () {
      var h = location.hash; if (h && document.querySelector(h)) setTimeout(function () { F.smooth.to(document.querySelector(h), { duration: 1.2, offset: -80 }); }, 300);
    }
  };
})(window.Folio);
