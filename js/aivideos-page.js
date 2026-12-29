/* aivideos-page.js — AI Videos page: 3D coverflow + full grid of clips */
(function (F) {
  F.pages.ai = {
    render: function () {
      F.sliders.initAI('.aipage');
      var l = F.aiVideos.list(), g = document.getElementById('ai-grid');
      g.innerHTML = l.map(function (v, i) { return '<div class="col-6 col-md-4 col-xl-3"><div data-3d="' + (i % 2 ? 'right' : 'left') + '">' + F.aiVideos.card(v, i) + '</div></div>'; }).join('');
      F.aiVideos.activate(g);
      document.getElementById('ai-count').textContent = l.length;
      document.getElementById('ai-secs').textContent = window.AI_PREVIEW_SECONDS || 5;
      document.querySelectorAll('.ai-ig').forEach(function (a) { a.href = window.SITE.instagram; });
    }
  };
})(window.Folio);
