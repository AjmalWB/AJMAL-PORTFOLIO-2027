/* boot.js — runs first (in <head>). Flags JS support and whether we arrived via a page transition. */
(function () {
  var d = document.documentElement;
  d.classList.add('js');
  window.Folio = window.Folio || { pages: {} };
  try {
    if (sessionStorage.getItem('folio-nav')) { d.classList.add('is-nav'); }
  } catch (e) {}
})();
