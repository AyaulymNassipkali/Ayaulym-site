/* Language switching, mobile menu, scroll animations, photo fallback.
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
    var m = /[?&]lang=(kk|ru|en)(&|$)/.exec(location.search);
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
      a.setAttribute('href', base + (base.indexOf('?') > -1 ? '&' : '?') + 'lang=' + lang);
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
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  /* Photo fallback: if assets/photo.jpg is missing, show initials instead */
  var photo = document.getElementById('photo');
  function showInitials() {
    if (!photo) { return; }
    var holder = photo.parentNode;
    holder.classList.add('no-photo');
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
    }, { threshold: 0.12 });
    each('.reveal', function (el) { observer.observe(el); });
  } else {
    each('.reveal', function (el) { el.classList.add('visible'); });
  }

  setLanguage(chooseInitialLanguage());
})();
