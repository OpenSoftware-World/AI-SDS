(function () {
    // English is the site default; a stored choice or ?lang= still wins.
    var DEFAULT_LANGUAGE = 'en';
    window.AI_SDS_DEFAULT_LANG = DEFAULT_LANGUAGE;

    try {
        var theme = localStorage.getItem('aisds-theme');
        var lang = localStorage.getItem('aisds-lang');

        // Mirrors i18n.js: an explicit ?lang= deep link overrides the stored
        // choice, so the <html lang> value is correct from the first byte.
        var query = null;
        try { query = new URLSearchParams(window.location.search).get('lang'); } catch (e) { query = null; }
        if (query) lang = query;

        if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        if (!lang || !/^[a-z]{2}(-[A-Za-z]{2,})?$/.test(lang)) lang = DEFAULT_LANGUAGE;

        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('lang', lang);

        // Load the active dictionary synchronously during <head> parsing. Every
        // page ships English copy, so an async pack leaves a window where the
        // English text paints and then jumps to the translation. Loading it here
        // makes main.js translate before the first paint instead. This is the
        // only way to load a dynamic script synchronously; i18n.js then sees the
        // dictionary already loaded and fires its ready event immediately.
        var current = document.currentScript;
        var base = (current && current.src)
            ? current.src.replace(/[^/]*$/, '')
            : 'assets/js/';
        var url = base + 'lang/' + encodeURIComponent(lang) + '.js';
        document.write('<script src="' + url + '"><\/script>');
    } catch (e) { /* storage disabled: keep defaults */
    }
})();
