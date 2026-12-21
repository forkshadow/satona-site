/* SATONA v3 — Manual language preference persistence & mobile drawer language switcher */
(function () {
  'use strict';
  try {
    var m = window.location.search.match(/[?&]lang=(en|fr|de|it|es)(?:&|$)/i);
    if (m) {
      try { window.localStorage.setItem('satona_lang_manual', m[1].toLowerCase()); } catch (e) {}
    }
    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest
        ? ev.target.closest('a[data-lang-choice], .v3-langs a[lang], .v3-drawer-langs a[lang]')
        : null;
      if (!target) return;
      var lang = (target.getAttribute('data-lang-choice') || target.getAttribute('lang') || '').toLowerCase();
      if (lang === 'en' || lang === 'fr' || lang === 'de' || lang === 'it' || lang === 'es') {
        try { window.localStorage.setItem('satona_lang_manual', lang); } catch (e) {}
      }
    }, true);

    var injectMobileLangs = function () {
      var drawer = document.getElementById('v3MobileDrawer') || document.querySelector('.v3-mobile-drawer');
      if (!drawer || drawer.querySelector('.v3-drawer-langs')) return;
      var sourceLangs = document.querySelector('.v3-langs');
      if (!sourceLangs) return;
      var links = sourceLangs.querySelectorAll('a[href]');
      if (!links.length) return;

      var docLang = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
      var labels = { fr: 'Langue', en: 'Language', de: 'Sprache', it: 'Lingua', es: 'Idioma' };

      var wrap = document.createElement('div');
      wrap.className = 'v3-drawer-langs';
      wrap.setAttribute('role', 'navigation');
      wrap.setAttribute('aria-label', labels[docLang] || 'Language');

      var title = document.createElement('span');
      title.className = 'v3-drawer-langs-label';
      title.textContent = labels[docLang] || 'Language';
      wrap.appendChild(title);

      var pills = document.createElement('div');
      pills.className = 'v3-drawer-langs-pills';

      for (var i = 0; i < links.length; i++) {
        var src = links[i];
        var a = document.createElement('a');
        var code = (src.getAttribute('data-lang-choice') || src.getAttribute('lang') || src.textContent || '').trim().toLowerCase();
        a.href = src.getAttribute('href');
        a.textContent = (src.textContent || code).trim().toUpperCase();
        if (code) {
          a.setAttribute('lang', code);
          a.setAttribute('data-lang-choice', code);
        }
        if (src.getAttribute('aria-current') === 'true' || code === docLang) {
          a.setAttribute('aria-current', 'true');
        }
        pills.appendChild(a);
      }

      wrap.appendChild(pills);
      drawer.appendChild(wrap);
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectMobileLangs);
    } else {
      injectMobileLangs();
    }
  } catch (e) {}
})();
