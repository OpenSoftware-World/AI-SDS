(function () {
    try {
        var theme = localStorage.getItem('aisds-theme');
        var lang = localStorage.getItem('aisds-lang');

        if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        if (!lang || !/^[a-z]{2}(-[A-Za-z]{2,})?$/.test(lang)) lang = 'tr';

        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('lang', lang);
    } catch (e) { /* storage disabled: keep defaults */ 
}})();