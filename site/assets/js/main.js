/* AI-SDS static site behaviour: theme, language, navigation, tabs, reveals. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var body = document.body;
  var languages = (window.AI_SDS_LANGUAGES && window.AI_SDS_LANGUAGES.length)
    ? window.AI_SDS_LANGUAGES
    : [{ code: 'tr', name: 'Türkçe', short: 'TR', locale: 'tr-TR' },
       { code: 'en', name: 'English', short: 'EN', locale: 'en-GB' }];
  // English is the site default; a stored choice or ?lang= still wins.
  var DEFAULT_LANGUAGE = window.AI_SDS_DEFAULT_LANG || 'en';
  var lang = doc.getAttribute('lang') || DEFAULT_LANGUAGE;
  var theme = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Optional deep links: ?lang=en&theme=dark (also useful for sharing a view).
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get('lang');
  var queryTheme = params.get('theme');
  // Keep the chosen language across pages; a ?lang= link still overrides it.
  var storedLang = null;
  try { storedLang = localStorage.getItem('aisds-lang'); } catch (e) { /* ignore */ }
  if (!queryLang && storedLang) lang = storedLang;
  if (queryLang) lang = queryLang;
  if (queryTheme === 'light' || queryTheme === 'dark') theme = queryTheme;

  body.classList.add('js');

  var isDocs = body.classList.contains('docs-page');
  var isUpdates = body.classList.contains('updates-page');
  var isBlog = body.classList.contains('blog-page');
  var isBlogPost = body.classList.contains('blog-post-page');

  // Read the dictionaries live: i18n.js fills them asynchronously, so the
  // first render waits for its "aisds:i18nready" event (see the bottom).
  function t(key) {
    var dict = window.AI_SDS_I18N || {};
    var table = dict[lang];
    if (table && table[key]) return table[key];
    // Only the active language is downloaded, so fall back to whichever
    // dictionary is actually present instead of assuming Turkish is loaded.
    for (var code in dict) {
      if (dict[code] && dict[code][key]) return dict[code][key];
    }
    return '';
  }

  function languageInfo(code) {
    for (var i = 0; i < languages.length; i++) {
      if (languages[i].code === code) return languages[i];
    }
    return null;
  }

  function hasDictionary(code) {
    return !!(window.AI_SDS_I18N && window.AI_SDS_I18N[code]);
  }

  // i18n.js exposes the on-demand loader it already uses for the first paint.
  function loadLanguage(code) {
    if (hasDictionary(code)) return Promise.resolve();
    if (typeof window.AI_SDS_LOAD_LANGUAGE === 'function') {
      return window.AI_SDS_LOAD_LANGUAGE(code);
    }
    return Promise.reject(new Error('Language loader unavailable'));
  }

  /* ---------- Language ---------- */

  function writeMeta(titleValue, descValue) {
    document.title = titleValue;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', descValue);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', titleValue);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', descValue);
  }

  function setMeta() {
    // A blog post keeps its own title and description while the UI language changes.
    if (isBlogPost) {
      var postTitle = body.getAttribute('data-post-title') || '';
      var postDesc = body.getAttribute('data-post-desc') || '';
      writeMeta(
        postTitle ? postTitle + ' — AI-SDS' : t('meta.blog.title'),
        postDesc || t('meta.blog.desc')
      );
      return;
    }

    var titleKey = isDocs ? 'meta.docs.title'
      : (isUpdates ? 'meta.updates.title' : (isBlog ? 'meta.blog.title' : 'meta.home.title'));
    var descKey = isDocs ? 'meta.docs.desc'
      : (isUpdates ? 'meta.updates.desc' : (isBlog ? 'meta.blog.desc' : 'meta.home.desc'));
    writeMeta(t(titleKey), t(descKey));
  }

  function formatDates() {
    // Dates are rendered by the build script; the browser localises them in place.
    var info = languageInfo(lang);
    var locale = (info && info.locale) || 'en-GB';
    document.querySelectorAll('[data-format-date]').forEach(function (el) {
      var iso = el.getAttribute('datetime');
      if (!iso) return;
      var value = new Date(iso + 'T00:00:00');
      if (isNaN(value.getTime())) return;
      try {
        el.textContent = new Intl.DateTimeFormat(locale, {
          day: 'numeric', month: 'long', year: 'numeric'
        }).format(value);
      } catch (e) { /* keep the server-rendered date */ }
    });
  }

  /* ---------- Updates changelog ---------- */

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  // Picks the entries for the active language. A missing translation falls back
  // to English, which the build script always ships.
  function updateEntries(code) {
    var data = window.AI_SDS_UPDATES;
    if (!data) return null;
    return data[code] || data[DEFAULT_LANGUAGE] || data.en || null;
  }

  /* Rebuilds the timeline in the active language. The server-rendered HTML is
     English so the page works without JavaScript; this keeps the entries in
     sync with the interface language chosen in the header. */
  function renderUpdates() {
    if (!isUpdates) return;
    var entries = updateEntries(lang);
    var timeline = document.querySelector('.updates-timeline');
    if (!entries || !entries.length || !timeline) return;

    var latestLabel = escapeHtml(t('updates.latest') || 'Latest');
    var markup = entries.map(function (entry, index) {
      var badge = index === 0
        ? '\n            <span class="updates-badge">' + latestLabel + '</span>'
        : '';
      var body = entry.html
        ? '\n            <div class="updates-entry-body">' + entry.html + '</div>'
        : '';
      var iso = escapeHtml(entry.date);
      return '        <article class="updates-entry">\n' +
        '          <div class="updates-entry-side">\n' +
        '            <time datetime="' + iso + '" data-format-date>' + iso + '</time>' + badge + '\n' +
        '          </div>\n' +
        '          <div class="updates-entry-main">\n' +
        '            <h2>' + escapeHtml(entry.title) + '</h2>' + body + '\n' +
        '          </div>\n' +
        '        </article>';
    }).join('\n');

    timeline.innerHTML = markup;
    formatDates();
  }

  var pendingLang = null;

  function setLangBusy(busy) {
    var btn = document.getElementById('langToggle');
    if (!btn) return;
    if (busy) btn.setAttribute('aria-busy', 'true');
    else btn.removeAttribute('aria-busy');
  }

  // Picks the requested language. A dictionary that is not loaded yet is
  // fetched on demand and the UI only switches once it is ready, so no frame
  // ever renders with missing translations. `remember` is false when the
  // language comes from the default or a failed download, never from a choice.
  function applyLanguage(next, remember) {
    var code = languageInfo(next) ? next : DEFAULT_LANGUAGE;
    if (hasDictionary(code)) {
      pendingLang = null;
      setLangBusy(false);
      renderLanguage(code, remember);
      return;
    }

    pendingLang = code;
    setLangBusy(true);
    loadLanguage(code).then(function () {
      if (pendingLang !== code) return;
      pendingLang = null;
      setLangBusy(false);
      renderLanguage(code, remember);
    }, function () {
      if (pendingLang !== code) return;
      pendingLang = null;
      setLangBusy(false);
      // The file is missing: keep a language that can actually be rendered.
      var keep = (lang !== code && hasDictionary(lang)) ? lang
        : (hasDictionary(DEFAULT_LANGUAGE) ? DEFAULT_LANGUAGE
        : (hasDictionary('tr') ? 'tr' : null));
      if (keep) renderLanguage(keep, false);
      else if (languageInfo(DEFAULT_LANGUAGE)) {
        loadLanguage(DEFAULT_LANGUAGE).then(function () {
          renderLanguage(DEFAULT_LANGUAGE, false);
        }, function () { /* keep page default */ });
      }
    });
  }

  function renderLanguage(next, remember) {
    lang = languageInfo(next) ? next : DEFAULT_LANGUAGE;
    doc.setAttribute('lang', lang);
    // Default and fallback renders must not overwrite the visitor's choice.
    if (remember !== false) {
      try { localStorage.setItem('aisds-lang', lang); } catch (e) { /* ignore */ }
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'));
      if (value) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var value = t(el.getAttribute('data-i18n-html'));
      if (value) el.innerHTML = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        var attr = (parts[0] || '').trim();
        var key = (parts[1] || '').trim();
        var value = t(key);
        if (attr && value) el.setAttribute(attr, value);
      });
    });

    // The visible code tracks the active language; the menu marks the selected row.
    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.setAttribute('aria-label', t('lang.menuLabel'));
      langBtn.setAttribute('title', t('lang.menuLabel'));
    }

    var langLabel = document.getElementById('langLabel');
    if (langLabel) {
      var current = languageInfo(lang);
      langLabel.textContent = current ? current.short : lang.toUpperCase();
    }

    var langList = document.getElementById('langList');
    if (langList) {
      langList.setAttribute('aria-label', t('lang.menuLabel'));
      Array.prototype.forEach.call(langList.querySelectorAll('.lang-option'), function (option) {
        var selected = option.getAttribute('data-lang') === lang;
        option.setAttribute('aria-checked', selected ? 'true' : 'false');
        option.setAttribute('aria-label', option.getAttribute('data-name') +
          (selected ? ', ' + t('lang.selected') : ''));
      });
    }

    var navBtn = document.getElementById('navToggle');
    if (navBtn) {
      var navOpen = navBtn.getAttribute('aria-expanded') === 'true';
      navBtn.setAttribute('aria-label', t(navOpen ? 'nav.close' : 'nav.open'));
    }

    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark'));
    }

    setMeta();
    formatDates();
    renderUpdates();
    document.dispatchEvent(new CustomEvent('aisds:languagechange', { detail: { lang: lang } }));
  }

  /* ---------- Theme ---------- */

  // One timer per button: a rapid second tap restarts the animation cleanly
  // instead of letting the previous timer strip the class mid-animation.
  var tapTimers = typeof WeakMap === 'function' ? new WeakMap() : null;

  function playNavPress(btn) {
    if (!btn || reduceMotionQuery.matches) return;
    if (tapTimers) {
      var pending = tapTimers.get(btn);
      if (pending) window.clearTimeout(pending);
    }
    btn.classList.remove('is-tapped');
    void btn.offsetWidth; // force a reflow so the animation restarts from frame 0
    btn.classList.add('is-tapped');
    var timer = window.setTimeout(function () {
      btn.classList.remove('is-tapped');
      if (tapTimers) tapTimers.delete(btn);
    }, 560); // past the longest keyframe (0.42s), so nothing is cut mid-flight
    if (tapTimers) tapTimers.set(btn, timer);
  }

  function applyTheme(next, announce) {
    theme = next === 'dark' ? 'dark' : 'light';
    doc.setAttribute('data-theme', theme);
    try { localStorage.setItem('aisds-theme', theme); } catch (e) { /* ignore */ }

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#f6f6f4');

    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.setAttribute('aria-label', t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark'));
      if (announce) btn.setAttribute('data-announce', '1');
    }
  }

  /* ---------- Language menu ---------- */

  var langMenu = document.getElementById('langMenu');
  var langToggle = document.getElementById('langToggle');
  var langList = document.getElementById('langList');

  function closeLangMenu(focusTrigger) {
    if (!langMenu || !langToggle) return;
    langMenu.classList.remove('is-open');
    langToggle.setAttribute('aria-expanded', 'false');
    if (focusTrigger) langToggle.focus();
  }

  function openLangMenu() {
    if (!langMenu || !langToggle || !langList) return;
    if (!langList.children.length) return;
    langMenu.classList.add('is-open');
    langToggle.setAttribute('aria-expanded', 'true');
    var selected = langList.querySelector('[aria-checked="true"]') || langList.firstElementChild;
    if (selected) selected.focus();
  }

  // The list is built from AI_SDS_LANGUAGES so a new language only needs one entry.
  if (langList) {
    languages.forEach(function (item) {
      var option = document.createElement('button');
      option.type = 'button';
      option.className = 'lang-option';
      option.setAttribute('role', 'menuitemradio');
      option.setAttribute('aria-checked', 'false');
      option.setAttribute('data-lang', item.code);
      option.setAttribute('data-name', item.name);
      option.innerHTML =
        '<span class="lang-option-label">' +
        '<span class="lang-option-flag" aria-hidden="true"></span>' +
        '<span class="lang-option-name"></span></span>' +
        '<span class="lang-option-meta"><span class="lang-option-code"></span>' +
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="m5 12 5 5L20 7"/></svg></span>';
      // The flag is trusted inline SVG from the registry, not user input.
      if (item.flag) option.querySelector('.lang-option-flag').innerHTML = item.flag;
      option.querySelector('.lang-option-name').textContent = item.name;
      option.querySelector('.lang-option-code').textContent = item.short;
      option.addEventListener('click', function () {
        applyLanguage(item.code);
        closeLangMenu(true);
      });
      langList.appendChild(option);
    });

    langList.addEventListener('keydown', function (event) {
      var items = Array.prototype.slice.call(langList.querySelectorAll('.lang-option'));
      var index = items.indexOf(document.activeElement);
      var next = null;

      if (event.key === 'ArrowDown') next = items[(index + 1) % items.length];
      else if (event.key === 'ArrowUp') next = items[(index - 1 + items.length) % items.length];
      else if (event.key === 'Home') next = items[0];
      else if (event.key === 'End') next = items[items.length - 1];
      else if (event.key === 'Escape') { closeLangMenu(true); return; }
      else if (event.key === 'Tab') { closeLangMenu(false); return; }

      if (next) {
        event.preventDefault();
        next.focus();
      }
    });
  }

  if (langMenu && langToggle) {
    langToggle.addEventListener('click', function () {
      if (langToggle.getAttribute('aria-expanded') === 'true') closeLangMenu(false);
      else openLangMenu();
    });

    langToggle.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      event.preventDefault();
      openLangMenu();
    });

    document.addEventListener('click', function (event) {
      if (!langMenu.classList.contains('is-open')) return;
      if (langMenu.contains(event.target)) return;
      closeLangMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (!langMenu.classList.contains('is-open')) return;
      closeLangMenu(true);
    });
  }

  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark', true);
      playNavPress(themeToggle);
    });
  }

  /* ---------- Mobile navigation ---------- */

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var header = document.querySelector('.site-header');

  function closeNav() {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', t('nav.open'));
    navLinks.classList.remove('is-open');
    body.classList.remove('nav-open');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeNav();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.setAttribute('aria-label', t('nav.close'));
        navLinks.classList.add('is-open');
        body.classList.add('nav-open');
      }
    });

    navLinks.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (navToggle.getAttribute('aria-expanded') !== 'true') return;
      if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  if (header) {
    if ('IntersectionObserver' in window) {
      // An 8px sentinel at the top of the document replaces the scrollY read.
      // IntersectionObserver updates the class during the current rendering
      // frame, before paint, without a synchronous layout read in JavaScript.
      var headerSentinel = document.createElement('div');
      headerSentinel.setAttribute('aria-hidden', 'true');
      headerSentinel.style.cssText =
        'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none;';
      body.insertBefore(headerSentinel, body.firstChild);

      var headerObserver = new IntersectionObserver(function (entries) {
        var entry = entries[entries.length - 1];
        header.classList.toggle('is-scrolled', !entry.isIntersecting);
      }, { threshold: 0 });
      headerObserver.observe(headerSentinel);
    } else {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  /* ---------- Reveal on scroll ---------- */

  var revealItems = document.querySelectorAll('.reveal');
  var reduceMotion = reduceMotionQuery.matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Smooth wheel scrolling ---------- */

  // Replaces the browser's instant/native wheel jump with a time based glide.
  // The motion is frame-rate independent, so 120Hz screens feel the same as
  // 60Hz, and it only ever touches wheel input: touch, keyboard, scrollbar and
  // in-page anchors keep their native behaviour.
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var GLIDE_TAU = 150;        // ms. Mouse wheel: one notch becomes a soft glide.
    var GLIDE_TAU_FINE = 70;    // ms. Trackpads already emit inertial deltas.
    var GLIDE_STOP = 0.5;       // px. Distance at which the glide settles.
    var GLIDE_MAX_DELTA = 2400; // px per event, keeps one flick controllable.

    var glidePosition = window.scrollY;
    var glideTarget = glidePosition;
    var glideFrame = null;
    var glideLast = 0;
    var glideWritten = glidePosition;
    var glideTau = GLIDE_TAU;
    var lastWheelAt = 0;
    var instantScroll = true;

    function maxScrollY() {
      return Math.max(0, doc.scrollHeight - window.innerHeight);
    }

    function clampScrollY(value) {
      return Math.min(Math.max(value, 0), maxScrollY());
    }

    // 'instant' skips the CSS smooth behaviour, so every frame lands exactly
    // where we ask. Browsers that reject it fall back to a style override.
    function writeScrollY(value) {
      glideWritten = value;
      if (instantScroll) {
        try {
          window.scrollTo({ top: value, left: 0, behavior: 'instant' });
          return;
        } catch (e) {
          instantScroll = false;
        }
      }
      doc.style.scrollBehavior = 'auto';
      window.scrollTo(0, value);
      doc.style.scrollBehavior = '';
    }

    function glideStep(now) {
      var dt = glideLast ? Math.min(now - glideLast, 64) : 16.7;
      glideLast = now;

      var remaining = glideTarget - glidePosition;
      if (Math.abs(remaining) <= GLIDE_STOP) {
        glidePosition = glideTarget = clampScrollY(glideTarget);
        writeScrollY(Math.round(glidePosition));
        glideFrame = null;
        glideLast = 0;
        return;
      }

      // Exponential ease: constant "feel" regardless of refresh rate.
      glidePosition += remaining * (1 - Math.exp(-dt / glideTau));
      writeScrollY(Math.round(glidePosition));
      glideFrame = window.requestAnimationFrame(glideStep);
    }

    function startGlide() {
      if (glideFrame !== null) return;
      glideLast = 0;
      glideFrame = window.requestAnimationFrame(glideStep);
    }

    // Convert the three wheel delta modes to pixels for a consistent feel.
    function normalizeWheelDelta(event) {
      var delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 16;
      else if (event.deltaMode === 2) delta *= window.innerHeight;
      return Math.max(-GLIDE_MAX_DELTA, Math.min(delta, GLIDE_MAX_DELTA));
    }

    // Leave scrolling to native handlers when the pointer is over a scrollable
    // element (a long code block, for instance) that can still move.
    function hasScrollableAncestor(node, deltaY) {
      var el = node && node.nodeType === 1 ? node : null;
      while (el && el !== body && el !== doc) {
        var overflowY = window.getComputedStyle(el).overflowY;
        if (/(auto|scroll|overlay)/.test(overflowY) && el.scrollHeight > el.clientHeight + 1) {
          if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
          if (deltaY < 0 && el.scrollTop > 0) return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    window.addEventListener('wheel', function (event) {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
      if (body.classList.contains('nav-open')) return;

      var delta = normalizeWheelDelta(event);
      if (!delta || maxScrollY() <= 0) return;
      if (hasScrollableAncestor(event.target, delta)) return;

      event.preventDefault();

      // High frequency + small jumps means a trackpad: it already carries its
      // own momentum, so use a shorter ease to avoid a double-inertia feel.
      var now = performance.now();
      var isFineGrained = Math.abs(delta) < 60 && now - lastWheelAt < 40;
      lastWheelAt = now;
      glideTau = isFineGrained ? GLIDE_TAU_FINE : GLIDE_TAU;

      // The page moved by another source (scrollbar, keyboard, anchor):
      // resync instead of fighting that movement.
      if (Math.abs(window.scrollY - glideWritten) > 1) {
        glidePosition = glideTarget = window.scrollY;
      }

      glideTarget = clampScrollY(glideTarget + delta);
      startGlide();
    }, { passive: false });

    // An external scroll source wins: drop our animation mid-flight.
    window.addEventListener('scroll', function () {
      if (glideFrame === null) return;
      if (Math.abs(window.scrollY - glideWritten) > 2) {
        glidePosition = glideTarget = window.scrollY;
        window.cancelAnimationFrame(glideFrame);
        glideFrame = null;
        glideLast = 0;
      }
    }, { passive: true });

    // Keep the animation state truthful when the page is resized or restored.
    window.addEventListener('resize', function () {
      glideTarget = clampScrollY(glideTarget);
    }, { passive: true });
  }

  /* ---------- Tabs ---------- */

  var tablist = document.querySelector('.tablist');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    function activateTab(tab, focus) {
      tabs.forEach(function (item) {
        var selected = item === tab;
        item.setAttribute('aria-selected', selected ? 'true' : 'false');
        item.setAttribute('tabindex', selected ? '0' : '-1');
        item.classList.toggle('is-active', selected);
        var panel = document.getElementById(item.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle('is-active', selected);
        }
      });
      if (focus) tab.focus();
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { activateTab(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var index = tabs.indexOf(tab);
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
        if (event.key === 'Home') next = tabs[0];
        if (event.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          event.preventDefault();
          activateTab(next, true);
        }
      });
    });
  }

  /* ---------- Copy buttons ---------- */

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(textarea);
    return ok;
  }

  document.querySelectorAll('[data-copy-target]').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = document.getElementById(button.getAttribute('data-copy-target'));
      if (!target) return;
      var text = target.innerText;
      var label = button.querySelector('span');
      var status = button.closest('.code-block') ?
        button.closest('.code-block').querySelector('.code-status') : null;

      function done(ok) {
        if (label) {
          label.textContent = t(ok ? 'install.copied' : 'install.copy');
        }
        if (status) {
          status.textContent = t(ok ? 'install.copied' : 'install.copy');
          window.setTimeout(function () { status.textContent = ''; }, 2400);
        }
        window.setTimeout(function () {
          if (label) label.textContent = t('install.copy');
        }, 2400);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () {
          done(fallbackCopy(text));
        });
      } else {
        done(fallbackCopy(text));
      }
    });
  });

  /* ---------- Documentation table of contents ---------- */

  if ((isDocs || isBlogPost) && 'IntersectionObserver' in window) {
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
    var linked = tocLinks.map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    }).filter(Boolean);

    if (linked.length) {
      var tocObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          tocLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-110px 0px -65% 0px', threshold: 0 });

      linked.forEach(function (section) { tocObserver.observe(section); });
    }
  }

  /* ---------- Blog search and tag filter ---------- */

  // The blog index is static, so filtering happens entirely in the browser.
  // Every card carries a normalized data-search haystack and data-tags keys
  // produced by site/scripts/build_blog.py.
  var blogToolbar = document.querySelector('.blog-toolbar');

  if (blogToolbar) {
    var blogCards = Array.prototype.slice.call(
      document.querySelectorAll('.blog-index-page .blog-card')
    );
    var blogSearch = document.getElementById('blogSearch');
    var blogSearchClear = document.getElementById('blogSearchClear');
    var blogTagGroup = document.getElementById('blogTags');
    var blogResult = document.getElementById('blogResult');
    var blogNoResults = document.getElementById('blogNoResults');
    var blogReset = document.getElementById('blogReset');
    var blogFeatured = document.getElementById('blogFeatured');
    var blogGrid = document.getElementById('blogGrid');
    var blogAllHead = document.getElementById('blogAllHead');

    // Mirrors normalize_search_text() in the build script: accents and the
    // Turkish dotless i are folded so "zeka" matches "zekâ".
    function normalizeSearch(value) {
      return String(value || '')
        .toLowerCase()
        .replace(/ı/g, 'i')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
    }

    var blogIndex = blogCards.map(function (card) {
      return {
        card: card,
        text: normalizeSearch(card.getAttribute('data-search') || card.textContent),
        tags: (card.getAttribute('data-tags') || '').split('|').filter(Boolean)
      };
    });

    var blogState = { tokens: [], tag: '' };
    var tagIndicator = null;
    var tagIndicatorReady = false;
    var isInitialBlogApply = true;

    // Single pill that slides between chips instead of flashing each chip's
    // own background, so switching tags is one compositor-friendly animation.
    if (blogTagGroup) {
      tagIndicator = document.createElement('span');
      tagIndicator.className = 'blog-chip-indicator is-hidden';
      tagIndicator.setAttribute('aria-hidden', 'true');
      blogTagGroup.appendChild(tagIndicator);
    }

    function positionTagIndicator(instant) {
      if (!tagIndicator || !blogTagGroup) return;
      var activeChip = blogTagGroup.querySelector('.blog-chip.is-active');
      if (!activeChip) {
        tagIndicator.classList.add('is-hidden');
        return;
      }
      var snap = instant || !tagIndicatorReady;
      if (snap) tagIndicator.classList.add('is-instant');
      tagIndicator.classList.remove('is-hidden');
      tagIndicator.style.width = activeChip.offsetWidth + 'px';
      tagIndicator.style.height = activeChip.offsetHeight + 'px';
      tagIndicator.style.transform =
        'translate3d(' + activeChip.offsetLeft + 'px,' + activeChip.offsetTop + 'px,0)';
      if (snap) {
        // Flush the snapped position before re-enabling transitions.
        void tagIndicator.offsetWidth;
        tagIndicator.classList.remove('is-instant');
        tagIndicatorReady = true;
      }
    }

    // Card entrance animation: opacity and transform only, removed on end so
    // the hover lift transition keeps working afterwards.
    function animateEnteringCards(cards) {
      if (!cards.length) return;
      cards.forEach(function (card) { card.classList.add('is-visible'); });
      if (reduceMotionQuery.matches) return;
      cards.forEach(function (card) { card.classList.remove('blog-card-enter'); });
      void blogToolbar.offsetWidth;
      cards.forEach(function (card, index) {
        card.style.setProperty('--blog-enter-index', String(Math.min(index, 5)));
        card.classList.add('blog-card-enter');
      });
    }

    blogCards.forEach(function (card) {
      card.addEventListener('animationend', function (event) {
        if (event.target !== card || event.animationName !== 'blogCardIn') return;
        card.classList.remove('blog-card-enter');
        card.style.removeProperty('--blog-enter-index');
      });
    });

    function blogCardMatches(entry) {
      if (blogState.tag && entry.tags.indexOf(blogState.tag) === -1) return false;
      for (var i = 0; i < blogState.tokens.length; i++) {
        if (entry.text.indexOf(blogState.tokens[i]) === -1) return false;
      }
      return true;
    }

    function countVisibleCards(container) {
      if (!container) return 0;
      return container.querySelectorAll('.blog-card:not([hidden])').length;
    }

    function setActiveTag(tag) {
      blogState.tag = tag || '';
      if (!blogTagGroup) return;
      Array.prototype.forEach.call(blogTagGroup.querySelectorAll('.blog-chip'), function (chip) {
        var active = (chip.getAttribute('data-tag') || '') === blogState.tag;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      positionTagIndicator(false);
    }

    function hasTagChip(tag) {
      if (!blogTagGroup) return false;
      return Array.prototype.some.call(
        blogTagGroup.querySelectorAll('.blog-chip'),
        function (chip) { return (chip.getAttribute('data-tag') || '') === tag; }
      );
    }

    function updateBlogUrl() {
      if (!window.history || !window.history.replaceState) return;
      var urlParams = new URLSearchParams(window.location.search);
      var query = blogSearch ? blogSearch.value.trim() : '';
      if (query) urlParams.set('q', query);
      else urlParams.delete('q');
      if (blogState.tag) urlParams.set('tag', blogState.tag);
      else urlParams.delete('tag');
      var search = urlParams.toString();
      var url = window.location.pathname + (search ? '?' + search : '') + window.location.hash;
      window.history.replaceState(null, '', url);
    }

    function applyBlogFilters() {
      blogState.tokens = normalizeSearch(blogSearch ? blogSearch.value : '').split(' ').filter(Boolean);

      var visible = 0;
      var enteringCards = [];
      blogIndex.forEach(function (entry) {
        var show = blogCardMatches(entry);
        var wasHidden = entry.card.hidden;
        entry.card.hidden = !show;
        if (show) {
          visible += 1;
          if (!isInitialBlogApply && wasHidden) enteringCards.push(entry.card);
        }
      });

      if (blogFeatured) blogFeatured.hidden = countVisibleCards(blogFeatured) === 0;
      if (blogGrid) {
        var gridVisible = countVisibleCards(blogGrid) > 0;
        blogGrid.hidden = !gridVisible;
        if (blogAllHead) blogAllHead.hidden = !gridVisible;
      }

      // Cards that switched from hidden to visible ease in with a short stagger.
      animateEnteringCards(enteringCards);

      var filtering = blogState.tokens.length > 0 || blogState.tag !== '';
      if (blogSearchClear) blogSearchClear.hidden = !(blogSearch && blogSearch.value);
      if (blogNoResults) blogNoResults.hidden = !(filtering && visible === 0);

      if (blogResult) {
        if (!filtering) blogResult.textContent = '';
        else if (visible === 0) blogResult.textContent = t('blog.resultsNone');
        else blogResult.textContent = t('blog.results').replace('{n}', String(visible));
      }

      updateBlogUrl();
      isInitialBlogApply = false;
    }

    if (blogTagGroup) {
      blogTagGroup.addEventListener('click', function (event) {
        var chip = event.target.closest ? event.target.closest('.blog-chip') : null;
        if (!chip) return;
        var value = chip.getAttribute('data-tag') || '';
        setActiveTag(value === blogState.tag ? '' : value);
        applyBlogFilters();
      });
    }

    if (blogSearch) {
      blogSearch.addEventListener('input', applyBlogFilters);
      blogSearch.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' || !blogSearch.value) return;
        blogSearch.value = '';
        applyBlogFilters();
        event.preventDefault();
      });
    }

    if (blogSearchClear) {
      blogSearchClear.addEventListener('click', function () {
        if (blogSearch) {
          blogSearch.value = '';
          blogSearch.focus();
        }
        applyBlogFilters();
      });
    }

    if (blogReset) {
      blogReset.addEventListener('click', function () {
        if (blogSearch) blogSearch.value = '';
        setActiveTag('');
        applyBlogFilters();
        if (blogSearch) blogSearch.focus();
      });
    }

    // Restore a shared ?q=...&tag=... view, then re-render on language change.
    var blogParams = new URLSearchParams(window.location.search);
    var initialQuery = blogParams.get('q') || '';
    var initialTag = normalizeSearch(blogParams.get('tag') || '');
    if (blogSearch && initialQuery) blogSearch.value = initialQuery;
    if (initialTag && hasTagChip(initialTag)) setActiveTag(initialTag);

    // Chip labels change width with the language, so snap the pill afterwards.
    document.addEventListener('aisds:languagechange', function () {
      positionTagIndicator(true);
      applyBlogFilters();
    });

    if (tagIndicator && blogTagGroup) {
      if ('ResizeObserver' in window) {
        new ResizeObserver(function () { positionTagIndicator(true); }).observe(blogTagGroup);
      } else {
        window.addEventListener('resize', function () { positionTagIndicator(true); }, { passive: true });
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { positionTagIndicator(true); });
      }
    }

    applyBlogFilters();
    positionTagIndicator(true);
  }

  /* ---------- Misc ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // The loader in i18n.js fills AI_SDS_I18N asynchronously, so the first
  // render waits for its event instead of showing empty translations.
  var started = false;
  function start() {
    if (started) return;
    started = true;
    // i18n.js reports the language it actually booted with; that differs from
    // `lang` when the requested dictionary file is missing. Only an explicit
    // ?lang= deep link is persisted here; defaults and fallbacks must not
    // overwrite a stored preference.
    applyLanguage(
      window.AI_SDS_I18N_LANG || lang,
      window.AI_SDS_I18N_LANG_SOURCE === 'query'
    );
    applyTheme(theme, false);
  }

  if (window.AI_SDS_I18N_READY) {
    start();
  } else {
    document.addEventListener('aisds:i18nready', start, { once: true });
    // Safety net: start anyway if the loader never fires its event.
    window.addEventListener('load', start, { once: true });
  }
})();
