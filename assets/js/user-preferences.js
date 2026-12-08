(function () {
    // English is the site default; a stored choice or ?lang= still wins.
    var DEFAULT_LANGUAGE = 'en';
    window.AI_SDS_DEFAULT_LANG = DEFAULT_LANGUAGE;

    try {
        var theme = localStorage.getItem('aisds-theme');
        var lang = localStorage.getItem('aisds-lang');

        if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        if (!lang || !/^[a-z]{2}(-[A-Za-z]{2,})?$/.test(lang)) lang = DEFAULT_LANGUAGE;

        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('lang', lang);
    } catch (e) { /* storage disabled: keep defaults */ 
}})();
