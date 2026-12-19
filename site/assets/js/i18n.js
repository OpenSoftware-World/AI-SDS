/* AI-SDS website translations loader.
 *
 * The dictionaries live in ./lang/<code>.js, one file per language. To add a
 * language, add it to the registry below and create its dictionary file; the
 * keys in each dictionary must stay in sync with the data-i18n attributes used
 * in the HTML pages.
 *
 * Only the visitor's active language is downloaded up front; the others are
 * fetched on demand through window.AI_SDS_LOAD_LANGUAGE() when the language
 * menu picks one. This keeps the first visit small instead of shipping every
 * dictionary to every page. Once the initial file has finished, this loader
 * fires the "aisds:i18nready" event so main.js can render.
 */
(function () {
  'use strict';

  /* Country flags for the language menu, drawn as inline SVG instead of emoji
     because Windows has no flag glyphs and would show bare letters. Every
     string is a complete 24x18 <svg> injected by main.js into the menu row. */
  var FLAGS = {
    tr: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#E30A17"/><circle cx="9.6" cy="9" r="4.7" fill="#fff"/><circle cx="11" cy="9" r="3.7" fill="#E30A17"/><path fill="#fff" d="M16.8 6.6 18.21 7.06 19.08 8.26 17.7 9.29 18.21 10.94 16.8 9.95 15.39 10.94 15.9 9.29 14.52 8.26 16.24 8.23Z"/></svg>',
    en: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#012169"/><path d="M0 0 24 18M24 0 0 18" stroke="#fff" stroke-width="4"/><path d="M0 0 24 18M24 0 0 18" stroke="#C8102E" stroke-width="2"/><path d="M12 0V18M0 9H24" stroke="#fff" stroke-width="6.5"/><path d="M12 0V18M0 9H24" stroke="#C8102E" stroke-width="3.6"/></svg>',
    de: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#000"/><rect y="6" width="24" height="6" fill="#DD0000"/><rect y="12" width="24" height="6" fill="#FFCE00"/></svg>',
    es: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#AA151B"/><rect y="4.5" width="24" height="9" fill="#F1BF00"/></svg>',
    fr: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#002395"/><rect x="8" width="8" height="18" fill="#fff"/><rect x="16" width="8" height="18" fill="#ED2939"/></svg>',
    it: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#009246"/><rect x="8" width="8" height="18" fill="#fff"/><rect x="16" width="8" height="18" fill="#CE2B37"/></svg>',
    sv: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#006AA7"/><path fill="#FECC00" d="M7 0h4v18H7zM0 7h24v4H0z"/></svg>',
    nl: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#AE1C28"/><rect y="6" width="24" height="6" fill="#fff"/><rect y="12" width="24" height="6" fill="#21468B"/></svg>',
    da: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#C8102E"/><path fill="#fff" d="M6.5 0h4.5v18H6.5zM0 7h24v3.6H0z"/></svg>',
    fi: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#fff"/><path fill="#002F6C" d="M7 0h4v18H7zM0 7h24v4H0z"/></svg>',
    ga: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#169B62"/><rect x="8" width="8" height="18" fill="#fff"/><rect x="16" width="8" height="18" fill="#FF883E"/></svg>',
    nb: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#BA0C2F"/><path fill="#fff" d="M6.5 0h5v18h-5zM0 6.5h24v5H0z"/><path fill="#00205B" d="M7.7 0h2.6v18H7.7zM0 7.7h24v2.6H0z"/></svg>',
    pt: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#046A38"/><rect x="9.6" width="14.4" height="18" fill="#DA291C"/><circle cx="9.6" cy="9" r="2.7" fill="#FFE900"/><circle cx="9.6" cy="9" r="1.7" fill="#fff"/><circle cx="9.6" cy="9" r="1" fill="#DA291C"/></svg>',
    'pt-BR': '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#009C3B"/><path d="M12 2 22 9 12 16 2 9Z" fill="#FFDF00"/><circle cx="12" cy="9" r="3.3" fill="#002776"/><path d="M8.8 8.3a3.3 3.3 0 0 1 6.4.8" stroke="#fff" stroke-width="0.9" fill="none"/></svg>',
    ja: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#fff"/><circle cx="12" cy="9" r="5.2" fill="#BC002D"/></svg>',
    ko: '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#fff"/><circle cx="12" cy="9" r="4" fill="#0047A0"/><path d="M8 9A2 2 0 0 1 12 9 2 2 0 0 0 16 9 4 4 0 0 0 8 9Z" fill="#CD2E3A"/></svg>',
    'zh-CN': '<svg viewBox="0 0 24 18"><rect width="24" height="18" fill="#EE1C25"/><path fill="#FFDE00" d="M5.5 2 7.26 2.57 8.35 4.07 6.59 5.35 7.26 7.43 5.5 6.15 3.74 7.43 4.41 5.35 2.65 4.07 3.74 2.57Z"/><circle cx="10" cy="2.6" r="0.8" fill="#FFDE00"/><circle cx="11.6" cy="4.4" r="0.8" fill="#FFDE00"/><circle cx="11.6" cy="6.8" r="0.8" fill="#FFDE00"/><circle cx="10" cy="8.6" r="0.8" fill="#FFDE00"/></svg>'
  };

  /* Language registry for the header menu. Instruction-set folders (instructions/<lang>/)
     match the website interface languages, available for all 17 languages. */
  window.AI_SDS_LANGUAGES = [
    { code: 'tr', name: 'Türkçe', short: 'TR', locale: 'tr-TR', flag: FLAGS.tr },
    { code: 'en', name: 'English', short: 'EN', locale: 'en-GB', flag: FLAGS.en },
    { code: 'de', name: 'Deutsch', short: 'DE', locale: 'de-DE', flag: FLAGS.de },
    { code: 'es', name: 'Español', short: 'ES', locale: 'es-ES', flag: FLAGS.es },
    { code: 'fr', name: 'Français', short: 'FR', locale: 'fr-FR', flag: FLAGS.fr },
    { code: 'it', name: 'Italiano', short: 'IT', locale: 'it-IT', flag: FLAGS.it },
    { code: 'sv', name: 'Svenska', short: 'SV', locale: 'sv-SE', flag: FLAGS.sv },
    { code: 'nl', name: 'Nederlands', short: 'NL', locale: 'nl-NL', flag: FLAGS.nl },
    { code: 'da', name: 'Dansk', short: 'DA', locale: 'da-DK', flag: FLAGS.da },
    { code: 'fi', name: 'Suomi', short: 'FI', locale: 'fi-FI', flag: FLAGS.fi },
    { code: 'ga', name: 'Gaeilge', short: 'GA', locale: 'ga-IE', flag: FLAGS.ga },
    { code: 'nb', name: 'Norsk bokmål', short: 'NB', locale: 'nb-NO', flag: FLAGS.nb },
    { code: 'pt', name: 'Português', short: 'PT', locale: 'pt-PT', flag: FLAGS.pt },
    { code: 'pt-BR', name: 'Português (Brasil)', short: 'BR', locale: 'pt-BR', flag: FLAGS['pt-BR'] },
    { code: 'ja', name: '日本語', short: 'JA', locale: 'ja-JP', flag: FLAGS.ja },
    { code: 'ko', name: '한국어', short: 'KO', locale: 'ko-KR', flag: FLAGS.ko },
    { code: 'zh-CN', name: '简体中文', short: 'ZH', locale: 'zh-CN', flag: FLAGS['zh-CN'] }
  ];

  window.AI_SDS_I18N = window.AI_SDS_I18N || {};
  window.AI_SDS_I18N_READY = false;

  // English is the site default. user-preferences.js (loaded first) publishes
  // the same value so both scripts agree on the fallback language.
  var DEFAULT_LANGUAGE = window.AI_SDS_DEFAULT_LANG || 'en';

  var current = document.currentScript;
  var base = (current && current.src)
    ? current.src.replace(/[^/]*$/, '') + 'lang/'
    : 'assets/js/lang/';

  var pending = {}; // code -> Promise, so parallel requests share one download

  function isKnown(code) {
    return window.AI_SDS_LANGUAGES.some(function (language) {
      return language.code === code;
    });
  }

  function isLoaded(code) {
    return !!(window.AI_SDS_I18N && window.AI_SDS_I18N[code]);
  }

  /* Fetches one dictionary. Returns a Promise that settles when the file is
     evaluated (or failed). A loaded language resolves immediately, and repeat
     calls while a download is in flight reuse the same promise. */
  function loadLanguage(code) {
    if (!isKnown(code)) return Promise.reject(new Error('Unknown language: ' + code));
    if (isLoaded(code)) return Promise.resolve();

    if (!pending[code]) {
      pending[code] = new Promise(function (resolve, reject) {
        var script = document.createElement('script');
        script.src = base + encodeURIComponent(code) + '.js';
        script.onload = function () {
          delete pending[code];
          resolve();
        };
        // A missing file cleanup keeps the menu usable and lets a retry happen.
        script.onerror = function () {
          delete pending[code];
          reject(new Error('Could not load language: ' + code));
        };
        document.head.appendChild(script);
      });
    }
    return pending[code];
  }

  window.AI_SDS_LOAD_LANGUAGE = loadLanguage;

  function ready() {
    window.AI_SDS_I18N_READY = true;
    document.dispatchEvent(new CustomEvent('aisds:i18nready'));
  }

  // Mirror main.js: ?lang= wins, then the stored choice, then the default.
  // The source tells main.js whether the boot language is a real preference
  // (query/stored) or just the fallback default, which must not be persisted.
  function initialLanguage() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { params = null; }
    var query = params ? params.get('lang') : null;
    if (query && isKnown(query)) return { code: query, source: 'query' };

    var stored = null;
    try { stored = localStorage.getItem('aisds-lang'); } catch (e) { /* ignore */ }
    if (stored && isKnown(stored)) return { code: stored, source: 'stored' };

    return { code: DEFAULT_LANGUAGE, source: 'default' };
  }

  var initial = initialLanguage();

  /* Load the active language first. If its file is missing, fall back to the
     default language (then Turkish) so the page still renders translated. */
  function fallbackLanguages() {
    return [DEFAULT_LANGUAGE, 'tr'].filter(function (code, index, list) {
      return isKnown(code) && code !== initial.code && list.indexOf(code) === index;
    });
  }

  function bootWith(code, source) {
    window.AI_SDS_I18N_LANG = code;
    window.AI_SDS_I18N_LANG_SOURCE = source;
    ready();
  }

  function tryFallbacks(index) {
    var chain = fallbackLanguages();
    if (index >= chain.length) return bootWith(initial.code, 'fallback');
    loadLanguage(chain[index]).then(function () {
      bootWith(chain[index], 'fallback');
    }, function () {
      tryFallbacks(index + 1);
    });
  }

  loadLanguage(initial.code).then(function () {
    bootWith(initial.code, initial.source);
  }, function () {
    tryFallbacks(0);
  });
})();
