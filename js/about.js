/* about.js — About page content (from window.PROFILE) */
(function (F) {
  F.pages.about = {
    render: function () {
      var P = window.PROFILE;
      document.getElementById('xp').innerHTML = P.experience.map(function (e) {
        return '<article class="xp__item" data-reveal><div><p class="xp__when">' + e.when + '</p></div><div><h3 class="h-sm">' + e.role + '</h3><p class="org mono" style="margin-top:8px">' + e.org + ' · ' + e.place + '</p></div><ul>' + e.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></article>';
      }).join('');
      document.getElementById('phil').innerHTML = P.philosophy.map(function (p, i) { return '<div data-reveal><b>0' + (i + 1) + '</b><h3 class="h-sm">' + p.t + '</h3><p>' + p.d + '</p></div>'; }).join('');
      document.getElementById('edu').innerHTML = P.education.map(function (e) { return '<li data-reveal><b>' + e.title + '</b><span class="dim mono">' + e.org + ' · ' + e.year + '</span></li>'; }).join('');
      document.getElementById('langs').innerHTML = P.languages.map(function (l) { return '<li data-reveal><span>' + l[0] + '</span><span>' + l[1] + '</span></li>'; }).join('');
      document.getElementById('skills').innerHTML = P.skills.map(function (s, i) { return '<li data-reveal><small>' + String(i + 1).padStart(2, '0') + '</small>' + s + '</li>'; }).join('');
      var top = F.layout.photo('about', 0);
      document.getElementById('about-ring').innerHTML = F.layout.photos.filter(function (p) { return p.src !== top; }).map(function (p, i) { return '<button type="button" class="gphoto" data-reveal><img src="' + p.src + '" alt="Ajmal, behind the work ' + (i + 1) + '" loading="lazy"></button>'; }).join('');
      var hero = document.getElementById('about-photo'); hero.src = F.layout.photo('about', 0);
      hero.onerror = function () { hero.onerror = null; hero.src = 'assets/images/ajmal-portrait.webp'; };
      document.getElementById('software').innerHTML = P.software.map(function (s) { return '<span>' + s + '</span>'; }).join('');
    },
    enter: function () {}
  };
})(window.Folio);/* about.js — About page content (from window.PROFILE) */
(function (F) {
  F.pages.about = {
    render: function () {
      var P = window.PROFILE;
      document.getElementById('xp').innerHTML = P.experience.map(function (e) {
        return '<article class="xp__item" data-reveal><div><p class="xp__when">' + e.when + '</p></div><div><h3 class="h-sm">' + e.role + '</h3><p class="org mono" style="margin-top:8px">' + e.org + ' · ' + e.place + '</p></div><ul>' + e.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></article>';
      }).join('');
      document.getElementById('phil').innerHTML = P.philosophy.map(function (p, i) { return '<div data-reveal><b>0' + (i + 1) + '</b><h3 class="h-sm">' + p.t + '</h3><p>' + p.d + '</p></div>'; }).join('');
      document.getElementById('edu').innerHTML = P.education.map(function (e) { return '<li data-reveal><b>' + e.title + '</b><span class="dim mono">' + e.org + ' · ' + e.year + '</span></li>'; }).join('');
      document.getElementById('langs').innerHTML = P.languages.map(function (l) { return '<li data-reveal><span>' + l[0] + '</span><span>' + l[1] + '</span></li>'; }).join('');
      document.getElementById('skills').innerHTML = P.skills.map(function (s, i) { return '<li data-reveal><small>' + String(i + 1).padStart(2, '0') + '</small>' + s + '</li>'; }).join('');
      /* your photos: change a number here to swap the main picture */
      var src = function (n) { return 'assets/images/photos/aju-' + String(n).padStart(2, '0') + '.webp'; };
      var MAIN = 11;
      var items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12].map(function (n) { return { src: src(n), title: 'Behind the work' }; });
      F.ring3d(document.getElementById('about-ring'), items);
      var hero = document.getElementById('about-photo');
      hero.onerror = function () { hero.onerror = null; hero.src = 'assets/images/ajmal-portrait.webp'; };
      hero.src = src(MAIN);
      document.getElementById('software').innerHTML = P.software.map(function (s) { return '<span>' + s + '</span>'; }).join('');
    },
    enter: function () {}
  };
})(window.Folio);
