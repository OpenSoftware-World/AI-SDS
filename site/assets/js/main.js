/* AI-SDS static site behaviour: theme, language, navigation, tabs, reveals. */
(function () {
  'use strict';

  var doc = document.documentElement;
  var body = document.body;
  var dict = window.AI_SDS_I18N || { tr: {}, en: {} };
  var lang = doc.getAttribute('lang') === 'en' ? 'en' : 'tr';
  var theme = doc.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';

  // Optional deep links: ?lang=en&theme=dark (also useful for sharing a view).
  var params = new URLSearchParams(window.location.search);
  var queryLang = params.get('lang');
  var queryTheme = params.get('theme');
  if (queryLang === 'tr' || queryLang === 'en') lang = queryLang;
  if (queryTheme === 'light' || queryTheme === 'dark') theme = queryTheme;

  body.classList.add('js');

  var isDocs = body.classList.contains('docs-page');

  function t(key) {
    var table = dict[lang] || {};
    return table[key] || (dict.tr && dict.tr[key]) || '';
  }

  /* ---------- Language ---------- */

  function setMeta() {
    var titleKey = isDocs ? 'meta.docs.title' : 'meta.home.title';
    var descKey = isDocs ? 'meta.docs.desc' : 'meta.home.desc';
    document.title = t(titleKey);

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t(descKey));

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t(titleKey));
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t(descKey));
  }

  function applyLanguage(next) {
    lang = next === 'en' ? 'en' : 'tr';
    doc.setAttribute('lang', lang);
    try { localStorage.setItem('aisds-lang', lang); } catch (e) { /* ignore */ }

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

    var langLabel = document.getElementById('langLabel');
    if (langLabel) langLabel.textContent = lang === 'tr' ? 'EN' : 'TR';

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.setAttribute('aria-label', lang === 'tr' ? 'Dili değiştir: English' : 'Switch language: Türkçe');
      langBtn.setAttribute('title', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    }

    var navBtn = document.getElementById('navToggle');
    if (navBtn) {
      var navOpen = navBtn.getAttribute('aria-expanded') === 'true';
      navBtn.setAttribute('aria-label', lang === 'tr'
        ? (navOpen ? 'Menüyü kapat' : 'Menüyü aç')
        : (navOpen ? 'Close menu' : 'Open menu'));
    }

    var themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', t(theme === 'dark' ? 'theme.toLight' : 'theme.toDark'));
    }

    setMeta();
  }

  /* ---------- Theme ---------- */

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

  var langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(lang === 'tr' ? 'en' : 'tr');
    });
  }

  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------- Mobile navigation ---------- */

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  var header = document.querySelector('.site-header');

  function closeNav() {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', lang === 'tr' ? 'Menüyü aç' : 'Open menu');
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
        navToggle.setAttribute('aria-label', lang === 'tr' ? 'Menüyü kapat' : 'Close menu');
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
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */

  var revealItems = document.querySelectorAll('.reveal');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  if (isDocs && 'IntersectionObserver' in window) {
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

  /* ---------- Misc ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLanguage(lang);
  applyTheme(theme, false);
})();
