/* AI-SDS website translations loader.
 *
 * The dictionaries live in ./lang/<code>.js, one file per language. To add a
 * language, add it to the registry below and create its dictionary file; the
 * keys in each dictionary must stay in sync with the data-i18n attributes used
 * in the HTML pages.
 *
 * The language files are loaded in parallel. Once every one of them has
 * finished, this loader fires the "aisds:i18nready" event so main.js can start
 * with the complete dictionaries in place.
 */
(function () {
  'use strict';

  /* Language registry for the header menu. Instruction-set folders (tr/, en/)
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

  var current = document.currentScript;
  var base = (current && current.src)
    ? current.src.replace(/[^/]*$/, '') + 'lang/'
    : 'assets/js/lang/';

  var remaining = window.AI_SDS_LANGUAGES.length;

  function ready() {
    window.AI_SDS_I18N_READY = true;
    document.dispatchEvent(new CustomEvent('aisds:i18nready'));
  }

  function finish() {
    remaining -= 1;
    if (remaining === 0) ready();
  }

  if (remaining === 0) {
    ready();
    return;
  }

  window.AI_SDS_LANGUAGES.forEach(function (language) {
    var script = document.createElement('script');
    script.src = base + encodeURIComponent(language.code) + '.js';
    script.async = false; // preserve registry order
    script.onload = finish;
    script.onerror = finish; // a missing file still lets the page boot
    document.head.appendChild(script);
  });
})();
