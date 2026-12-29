/* ai-videos.js — AI video cards.
   • Each card shows ONLY the first 5 seconds of its clip (muted, looping), and only while it is on screen.
   • Clicking a card opens your Instagram profile (SITE.instagram) in a new tab.
   • Videos come from assets/ai-videos/ (auto-detected by UPDATE-ASSETS.bat). If none are there yet, the
     five AI thumbnails from portfolio-data.js are shown instead, so the section is never empty. */
(function (F) {
  var SECS = function () { return window.AI_PREVIEW_SECONDS || 5; };
  function list() {
    var v = (window.ASSETS && window.ASSETS.aiVideos) || [];
    if (v.length) return v.map(function (x) { return { title: x.title, src: x.src, poster: x.poster || '' }; });
    return window.PROJECTS.filter(function (p) { return p.category === 'AI Videos' && !p.hidden; }).map(function (p) { return { title: p.title.replace(/^AI Video Concept \d+ — /, ''), src: '', poster: p.thumbnail }; });
  }
  F.aiVideos = {
    list: list,
    card: function (v, i) {
      var media = v.src
        ? '<video muted playsinline preload="none" disablepictureinpicture data-src="' + v.src + '"' + (v.poster ? ' poster="' + v.poster + '"' : '') + ' aria-label="' + v.title.replace(/"/g, '&quot;') + ' — 5 second preview"></video>'
        : '<img src="' + v.poster + '" alt="' + v.title.replace(/"/g, '&quot;') + ' — preview" loading="lazy">';
      return '<a class="vcard" href="' + (v.src || v.poster) + '" data-full="' + v.src.replace('-p.mp4', '.mp4') + '" data-cursor="Play" data-tilt>' +
        '<span class="vcard__frame">' + media + '<span class="vcard__scan"></span><span class="vcard__badge"><i></i>Preview</span>' +
        '<span class="vcard__go">' + F.icons.arrow + '</span></span>' +
        '<span class="vcard__meta"><small>' + String(i + 1).padStart(2, '0') + ' · AI video</small><strong>' + v.title + '</strong><em>Tap to watch</em></span></a>';
    },
    /* lazy-play: load + play only when visible, loop the first N seconds, pause when offscreen */
    activate: function (root) {
      var vids = root.querySelectorAll('video[data-src]'); if (!vids.length) return;
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) {
            if (!v.src) { v.src = v.dataset.src; v.load(); }
            v.muted = true;
            var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
          } else { v.pause(); }
        });
      }, { threshold: 0.35 });
      vids.forEach(function (v) {
        v.addEventListener('timeupdate', function () { if (v.currentTime >= SECS()) { v.currentTime = 0; } });
        v.addEventListener('ended', function () { v.currentTime = 0; v.play().catch(function () {}); });
        io.observe(v);
      });
    },
    render: function (el) { el.innerHTML = list().map(this.card); this.activate(el); }
  };
})(window.Folio);
