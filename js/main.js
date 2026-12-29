/* main.js — boots every page in the right order */
(function (F) {
  function start() {
    var page = document.body.dataset.page;
    F.layout.mount();
    F.smooth.init();
    if (F.pages[page]) F.pages[page].render();
    F.cursor.init();
    if (F.bg) F.bg.init();
    F.nav.init();
    F.preloader.run().then(function () {
      F.animations.init();
      if (F.pages[page] && F.pages[page].enter) F.pages[page].enter();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(window.Folio);
