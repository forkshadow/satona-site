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

/* SATONA v3 — Floating language switcher (flag), always reachable while scrolling */
(function () {
  'use strict';
  try {
    if (window.__satonaLangFloat) return;
    window.__satonaLangFloat = true;
    var LANGS = [
      { code: 'en', name: 'English' }, { code: 'fr', name: 'Français' },
      { code: 'de', name: 'Deutsch' }, { code: 'it', name: 'Italiano' }, { code: 'es', name: 'Español' }
    ];
    var FLAGS = {
      en: '<svg viewBox="0 0 60 40" width="20" height="14" aria-hidden="true"><clipPath id="sfUk"><rect width="60" height="40" rx="5"/></clipPath><g clip-path="url(#sfUk)"><rect width="60" height="40" fill="#012169"/><path d="M0,0 60,40M60,0 0,40" stroke="#fff" stroke-width="8"/><path d="M0,0 60,40M60,0 0,40" stroke="#C8102E" stroke-width="3"/><path d="M30,0V40M0,20H60" stroke="#fff" stroke-width="12"/><path d="M30,0V40M0,20H60" stroke="#C8102E" stroke-width="7"/></g></svg>',
      fr: '<svg viewBox="0 0 60 40" width="20" height="14" aria-hidden="true"><clipPath id="sfFr"><rect width="60" height="40" rx="5"/></clipPath><g clip-path="url(#sfFr)"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ED2939"/></g></svg>',
      de: '<svg viewBox="0 0 60 40" width="20" height="14" aria-hidden="true"><clipPath id="sfDe"><rect width="60" height="40" rx="5"/></clipPath><g clip-path="url(#sfDe)"><rect width="60" height="14" fill="#000"/><rect y="13.3" width="60" height="14" fill="#DD0000"/><rect y="26.6" width="60" height="13.4" fill="#FFCE00"/></g></svg>',
      it: '<svg viewBox="0 0 60 40" width="20" height="14" aria-hidden="true"><clipPath id="sfIt"><rect width="60" height="40" rx="5"/></clipPath><g clip-path="url(#sfIt)"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#CE2B37"/></g></svg>',
      es: '<svg viewBox="0 0 60 40" width="20" height="14" aria-hidden="true"><clipPath id="sfEs"><rect width="60" height="40" rx="5"/></clipPath><g clip-path="url(#sfEs)"><rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/></g></svg>'
    };
    var LABEL = { fr: 'Changer de langue', en: 'Change language', de: 'Sprache wählen', it: 'Cambia lingua', es: 'Cambiar idioma' };

    function urlFor(code) {
      var src = document.querySelector('.v3-langs a[data-lang-choice="' + code + '"], .v3-langs a[lang="' + code + '"]');
      if (src && src.getAttribute('href')) return src.getAttribute('href');
      var path = window.location.pathname.replace(/^\/(fr|de|it|es)(\/|$)/, '/');
      if (path === '') path = '/';
      if (path === '/index.html') path = '/';
      return code === 'en' ? path : '/' + code + path;
    }

    function build() {
      if (document.querySelector('.v3-lang-float')) return;
      var cur = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
      if (!FLAGS[cur]) cur = 'en';
      var wrap = document.createElement('div');
      wrap.className = 'v3-lang-float';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'v3-lang-float-btn';
      btn.setAttribute('aria-haspopup', 'true');
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', (LABEL[cur] || LABEL.en) + ' (' + cur.toUpperCase() + ')');
      btn.innerHTML = FLAGS[cur] + '<span class="v3-lang-float-code">' + cur.toUpperCase() + '</span><svg class="v3-lang-float-chev" viewBox="0 0 10 6" width="9" height="6" aria-hidden="true"><path d="M1 5l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
      var menu = document.createElement('div');
      menu.className = 'v3-lang-float-menu';
      menu.setAttribute('role', 'menu');
      menu.hidden = true;
      LANGS.forEach(function (l) {
        var a = document.createElement('a');
        a.href = urlFor(l.code);
        a.setAttribute('role', 'menuitem');
        a.setAttribute('lang', l.code);
        a.setAttribute('hreflang', l.code);
        a.setAttribute('data-lang-choice', l.code);
        if (l.code === cur) a.setAttribute('aria-current', 'true');
        a.innerHTML = FLAGS[l.code] + '<span>' + l.name + '</span>';
        menu.appendChild(a);
      });
      wrap.appendChild(menu);
      wrap.appendChild(btn);
      document.body.appendChild(wrap);

      function setOpen(o) {
        menu.hidden = !o;
        btn.setAttribute('aria-expanded', o ? 'true' : 'false');
        wrap.classList.toggle('is-open', o);
      }
      btn.addEventListener('click', function (ev) { ev.stopPropagation(); setOpen(menu.hidden); });
      document.addEventListener('click', function (ev) { if (!wrap.contains(ev.target)) setOpen(false); });
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); } });
      var drawer = document.getElementById('v3MobileDrawer');
      if (drawer && window.MutationObserver) {
        var sync = function () {
          var openD = !drawer.hidden && (drawer.classList.contains('is-open') || drawer.classList.contains('open') || drawer.getAttribute('aria-hidden') === 'false');
          if (openD) setOpen(false);
          wrap.classList.toggle('is-hidden', openD);
        };
        new MutationObserver(sync).observe(drawer, { attributes: true, attributeFilter: ['class', 'hidden', 'aria-hidden'] });
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
  } catch (e) {}
})();
