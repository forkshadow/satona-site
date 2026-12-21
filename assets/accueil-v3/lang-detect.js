/* SATONA v3 — Manual language preference persistence */
(function () {
  'use strict';
  try {
    var m = window.location.search.match(/[?&]lang=(en|fr|de|it|es)(?:&|$)/i);
    if (m) {
      try { window.localStorage.setItem('satona_lang_manual', m[1].toLowerCase()); } catch (e) {}
    }
    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest('a[data-lang-choice], .v3-langs a[lang]') : null;
      if (!target) return;
      var lang = (target.getAttribute('data-lang-choice') || target.getAttribute('lang') || '').toLowerCase();
      if (lang === 'en' || lang === 'fr' || lang === 'de' || lang === 'it' || lang === 'es') {
        try { window.localStorage.setItem('satona_lang_manual', lang); } catch (e) {}
      }
    }, true);
  } catch (e) {}
})();
