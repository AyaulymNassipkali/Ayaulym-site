/* Language switching, mobile menu, dot-matrix numerals, scroll animations, photo fallback.
   Requires js/i18n.js (window.I18N). No external libraries. */
(function () {
  'use strict';

  var LANGS = ['kk', 'ru', 'en'];
  var STORAGE_KEY = 'lang';
  var dict = window.I18N || {};

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function storageGet() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function storageSet(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage blocked: ignore */ }
  }

  function fromUrl() {
    var m = /[?&]lang=(kk|ru|en)(&|$|#)/.exec(location.search + location.hash);
    return m ? m[1] : null;
  }

  function fromBrowser() {
    var code = String(navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(code) > -1 ? code : 'en';
  }

  function chooseInitialLanguage() {
    var saved = storageGet();
    if (LANGS.indexOf(saved) === -1) { saved = null; }
    return fromUrl() || saved || fromBrowser();
  }

  /* Returns the text for a key; falls back to English if a translation is missing. */
  function t(key, lang) {
    var table = dict[lang] || {};
    if (table[key] !== undefined) { return table[key]; }
    return (dict.en || {})[key] || '';
  }

  /* Adds ?lang=xx to an internal link while keeping any #fragment */
  function withLang(base, lang) {
    var parts = base.split('#');
    var path = parts[0];
    var hash = parts.length > 1 ? '#' + parts.slice(1).join('#') : '';
    return path + (path.indexOf('?') > -1 ? '&' : '?') + 'lang=' + lang + hash;
  }

  function applyLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);

    each('[data-i18n]', function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    each('[data-i18n-alt]', function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'), lang));
    });
    each('[data-i18n-aria]', function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'), lang));
    });

    /* Page title and meta description */
    var titleKey = document.body.getAttribute('data-title-key');
    var descKey = document.body.getAttribute('data-desc-key');
    if (titleKey) {
      var pageTitle = t(titleKey, lang);
      var siteName = t('name', lang);
      document.title = titleKey === 'name' ? siteName : pageTitle + ' | ' + siteName;
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta && descKey) { meta.setAttribute('content', t(descKey, lang)); }

    /* Language buttons */
    each('[data-lang]', function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    /* Internal links keep the chosen language even if browser storage is blocked */
    each('a[data-internal]', function (a) {
      var base = a.getAttribute('data-href');
      if (!base) {
        base = a.getAttribute('href');
        a.setAttribute('data-href', base);
      }
      a.setAttribute('href', withLang(base, lang));
    });

    /* Keep the address bar in sync, so the link can be shared */
    try {
      var url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url.toString());
    } catch (e) { /* ignore */ }
  }

  function setLanguage(lang) {
    if (LANGS.indexOf(lang) === -1) { lang = 'en'; }
    storageSet(lang);
    applyLanguage(lang);
  }

  /* Language buttons */
  each('[data-lang]', function (btn) {
    btn.addEventListener('click', function () {
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  /* Mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var sidebar = document.getElementById('sidebar');
  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', function () {
      var open = sidebar.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  /* Dot-matrix numerals: 5x7 glyphs drawn as SVG circles (no font, no image) */
  var GLYPHS = {
    '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100']
  };

  function renderDotMatrix(el) {
    var text = String(el.getAttribute('data-dm') || '');
    var glyphs = [];
    for (var i = 0; i < text.length; i++) {
      if (GLYPHS[text.charAt(i)]) { glyphs.push(GLYPHS[text.charAt(i)]); }
    }
    if (!glyphs.length || el.firstChild) { return; }

    var PITCH = 10, RADIUS = 3.6, NS = 'http://www.w3.org/2000/svg';
    var width = (glyphs.length * 6 - 1) * PITCH;
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + width + ' ' + (7 * PITCH));
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.style.aspectRatio = width + ' / ' + (7 * PITCH);

    var lit = 0;
    glyphs.forEach(function (glyph, gi) {
      for (var row = 0; row < 7; row++) {
        for (var col = 0; col < 5; col++) {
          var on = glyph[row].charAt(col) === '1';
          var dot = document.createElementNS(NS, 'circle');
          dot.setAttribute('cx', (gi * 6 + col) * PITCH + PITCH / 2);
          dot.setAttribute('cy', row * PITCH + PITCH / 2);
          dot.setAttribute('r', RADIUS);
          dot.setAttribute('class', on ? 'on' : 'off');
          if (on) { dot.style.setProperty('--i', lit++); }
          svg.appendChild(dot);
        }
      }
    });

    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', text);
    el.appendChild(svg);
  }

  /* Row of dots, e.g. 20 students = 20 dots (decorative, the number is also written in text) */
  function renderDots(el) {
    var count = parseInt(el.getAttribute('data-dots'), 10);
    if (!count || el.firstChild) { return; }
    el.style.setProperty('--per', el.getAttribute('data-per') || '10');
    el.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < count; i++) { el.appendChild(document.createElement('i')); }
  }

  each('[data-dm]', renderDotMatrix);
  each('[data-dots]', renderDots);

  /* Photo fallback: if assets/photo.jpg is missing, show initials instead */
  var photo = document.getElementById('photo');
  function showInitials() {
    if (!photo) { return; }
    photo.parentNode.classList.add('no-photo');
    photo.style.display = 'none';
  }
  if (photo) {
    photo.addEventListener('error', showInitials);
    if (photo.complete && photo.naturalWidth === 0) { showInitials(); }
  }

  /* Scroll animations (disabled for users who prefer reduced motion) */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    each('.reveal', function (el) { observer.observe(el); });
  } else {
    each('.reveal', function (el) { el.classList.add('visible'); });
  }

  setLanguage(chooseInitialLanguage());
})();
