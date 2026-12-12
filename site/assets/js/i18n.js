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

  /* Language registry for the header menu. Instruction-set folders (instructions/tr/, instructions/en/)
     are separate from the website interface languages. */
  window.AI_SDS_LANGUAGES = [
    { code: 'tr', name: 'Türkçe', short: 'TR', locale: 'tr-TR' },
    { code: 'en', name: 'English', short: 'EN', locale: 'en-GB' },
    { code: 'de', name: 'Deutsch', short: 'DE', locale: 'de-DE' },
    { code: 'es', name: 'Español', short: 'ES', locale: 'es-ES' },
    { code: 'fr', name: 'Français', short: 'FR', locale: 'fr-FR' },
    { code: 'it', name: 'Italiano', short: 'IT', locale: 'it-IT' },
    { code: 'sv', name: 'Svenska', short: 'SV', locale: 'sv-SE' },
    { code: 'nl', name: 'Nederlands', short: 'NL', locale: 'nl-NL' },
    { code: 'da', name: 'Dansk', short: 'DA', locale: 'da-DK' },
    { code: 'fi', name: 'Suomi', short: 'FI', locale: 'fi-FI' },
    { code: 'ga', name: 'Gaeilge', short: 'GA', locale: 'ga-IE' },
    { code: 'nb', name: 'Norsk bokmål', short: 'NB', locale: 'nb-NO' },
    { code: 'pt', name: 'Português', short: 'PT', locale: 'pt-PT' },
    { code: 'pt-BR', name: 'Português (Brasil)', short: 'BR', locale: 'pt-BR' },
    { code: 'ja', name: '日本語', short: 'JA', locale: 'ja-JP' },
    { code: 'ko', name: '한국어', short: 'KO', locale: 'ko-KR' },
    { code: 'zh-CN', name: '简体中文', short: 'ZH', locale: 'zh-CN' }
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
