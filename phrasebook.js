/* Phrasebook helpers: the thumb-index of language tabs and the bracketed tone label.
   The tabs are a second view of the target language picker. A click on a tab clicks the
   matching language option, so script.js stays the single owner of language state. */
(() => {
    'use strict';

    // Script glyph for non-Latin languages, two-letter code for Latin ones.
    const GLYPHS = {
        en: 'EN', es: 'ES', fr: 'FR', de: 'DE', it: 'IT', pt: 'PT', ru: 'Ж', zh: '中', ja: 'あ', ko: '한',
        ar: 'ع', hi: 'हि', nl: 'NL', pl: 'PL', tr: 'TR', vi: 'VI', th: 'ไ', sv: 'SV', el: 'Ω', he: 'ע'
    };
    const TONES = { neutral: '[NEUTRAL]', formal: '[FORMAL]', informal: '[CASUAL]' };

    function toneLabel(value) {
        return TONES[value] || TONES.neutral;
    }

    function buildThumbIndex(doc, mount) {
        const options = [...doc.querySelectorAll('.target-lang .lang-option')];
        const nav = doc.createElement('nav');
        nav.className = 'thumb-index';
        nav.setAttribute('aria-label', 'Target language');
        const tabs = options.map(option => {
            const code = option.dataset.lang;
            const name = option.querySelector('.lang-label').textContent;
            const tab = doc.createElement('button');
            tab.type = 'button';
            tab.className = 'thumb-tab';
            tab.textContent = GLYPHS[code] || code.toUpperCase();
            tab.setAttribute('aria-label', name);
            tab.setAttribute('lang', code);
            tab.title = name;
            tab.addEventListener('click', () => option.click());
            tab.addEventListener('keydown', event => {
                const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
                if (!step) return;
                event.preventDefault();
                const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
                next.focus();
            });
            return tab;
        });
        function sync() {
            options.forEach((option, i) => {
                tabs[i].setAttribute('aria-pressed', String(option.classList.contains('selected')));
            });
        }
        nav.append(...tabs);
        sync();
        if (typeof MutationObserver !== 'undefined' && options.length) {
            new MutationObserver(sync).observe(options[0].parentNode, { subtree: true, attributes: true, attributeFilter: ['class'] });
        }
        mount.append(nav);
        return nav;
    }

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { GLYPHS, toneLabel, buildThumbIndex };
    } else {
        window.Phrasebook = { GLYPHS, toneLabel, buildThumbIndex };
        const out = document.querySelector('.output-section');
        if (out) buildThumbIndex(document, out);
        const tone = document.querySelector('.entry-tone');
        const select = document.getElementById('formality');
        if (tone && select) {
            const show = () => { tone.textContent = toneLabel(select.value); };
            select.addEventListener('change', show);
            show();
        }
    }
})();
