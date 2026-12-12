// ReadLand pages: Spanish or English. Saved choice, else the browser's language
// (Spanish for any "es-*", English otherwise). ?lang=es / ?lang=en forces one.
(function () {
    var root = document.documentElement;
    var KEY = 'readland-lang';

    function pick() {
        var forced = new URLSearchParams(location.search).get('lang');
        if (forced === 'es' || forced === 'en') return forced;
        try {
            var saved = localStorage.getItem(KEY);
            if (saved === 'es' || saved === 'en') return saved;
        } catch (e) { /* storage unavailable */ }
        var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
        return nav.toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
    }

    function apply(lang) {
        root.setAttribute('data-lang', lang);
        root.setAttribute('lang', lang);
        var title = root.getAttribute('data-title-' + lang);
        if (title) document.title = title;
        var buttons = document.querySelectorAll('[data-set-lang]');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].setAttribute('aria-pressed', String(buttons[i].getAttribute('data-set-lang') === lang));
        }
    }

    apply(pick());
    document.addEventListener('DOMContentLoaded', function () {
        apply(root.getAttribute('data-lang'));
        document.addEventListener('click', function (event) {
            var button = event.target.closest('[data-set-lang]');
            if (!button) return;
            var lang = button.getAttribute('data-set-lang');
            try { localStorage.setItem(KEY, lang); } catch (e) { /* storage unavailable */ }
            apply(lang);
        });
    });
})();
