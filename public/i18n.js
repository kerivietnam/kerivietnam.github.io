(function () {
    'use strict';

    var languages = [
        { code: 'vi', label: 'Tiếng Việt' },
        { code: 'en', label: 'English' },
        { code: 'de', label: 'Deutsch' },
        { code: 'fr', label: 'Français' },
        { code: 'ja', label: '日本語' },
        { code: 'ko', label: '한국어' }
    ];

    var translations = {};
    var currentLanguage = 'vi';
    var picker, label, menu, toggle;

    // Load translations from JSON file
    function loadTranslations(callback) {
        fetch('./public/translations.json?v=20261210-3')
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('Failed to load translations');
                }
                return response.json();
            })
            .then(function(data) {
                translations = data;
                if (callback) callback();
            })
            .catch(function(error) {
                console.error('Error loading translations:', error);
                // Use empty translations as fallback
                translations = {};
                if (callback) callback();
            });
    }

    // Get translation for a key
    function t(key, lang) {
        lang = lang || currentLanguage;
        if (translations[lang] && translations[lang][key]) {
            return translations[lang][key];
        }
        // Fallback to Vietnamese if translation not found
        if (translations['vi'] && translations['vi'][key]) {
            return translations['vi'][key];
        }
        return key;
    }

    // Apply translations to the page
    function applyTranslations(lang) {
        currentLanguage = lang;
        
        // Update document title
        document.title = t('site_title', lang);
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;

        // Update all elements with data-i18n attribute
        var elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(function(element) {
            var key = element.getAttribute('data-i18n');
            var translation = t(key, lang);
            
            // Check if element is an input with placeholder
            if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
                element.placeholder = translation;
            } else {
                // Use innerHTML to support HTML tags like <br />
                element.innerHTML = translation;
            }
        });

        // Keep the legacy project selector label in sync with its translated button.
        var projectLabel = document.querySelector('[data-uia="language-picker-header+label"]');
        if (projectLabel) {
            projectLabel.textContent = t('projects_label', lang);
        }

        // Update language label in picker
        var langObj = languages.find(function(l) { return l.code === lang; });
        if (langObj && label) {
            label.textContent = langObj.label;
        }

        // Save to localStorage
        localStorage.setItem('keri-language', lang);

        // Update URL query parameter
        updateLanguageQuery(lang);

        document.dispatchEvent(new CustomEvent('keri:languageapplied', { detail: { lang: lang } }));
    }

    function updateLanguageQuery(lang) {
        if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
            return;
        }

        try {
            var url = new URL(window.location.href);
            url.searchParams.set('lang', lang);
            window.history.replaceState(null, '', url.pathname + url.search + url.hash);
        } catch (e) {
            console.warn('Could not update URL:', e);
        }
    }

    function getVietnameseHomeUrl() {
        if (window.location.hostname === 'keri.vn' || window.location.hostname === 'www.keri.vn') {
            return 'https://keri.vn/';
        }

        var path = window.location.pathname
            .replace(/(?:vi|en|de|fr|ja|ko)(?:\/index\.html)?\/?$/i, '')
            .replace(/index\.html$/i, '');
        if (!path.endsWith('/')) path += '/';
        return window.location.origin + path;
    }

    function setLanguage(lang, updateUrl) {
        if (lang === 'vi') {
            localStorage.setItem('keri-language', 'vi');
            window.location.assign(getVietnameseHomeUrl());
            return;
        }

        applyTranslations(lang);
        
        if (menu) {
            menu.hidden = true;
        }
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
        }

        // Smooth scroll to top to show language change
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function createLanguagePicker() {
        var style = document.createElement('style');
        style.textContent = [
            '#language-picker { position: fixed; top: 28px; right: 28px; z-index: 999; font-family: Arial, Helvetica, sans-serif; }',
            'html.translated-ltr #language-picker, html.translated-rtl #language-picker { top: 76px; }',
            '#language-picker-toggle { align-items: center; background: #71859f; border: 2px solid #fff; border-radius: 7px; box-shadow: 0 0 0 2px rgba(32, 48, 66, .55); box-sizing: border-box; color: #fff; cursor: pointer; display: flex; font-size: 20px; height: 50px; justify-content: space-between; padding: 8px 22px; width: 166px; transition: all 0.3s ease; }',
            '#language-picker-toggle:hover { background: #5a6d85; transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); }',
            '#language-picker-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }',
            '#language-picker-chevron { border-bottom: 2px solid #fff; border-right: 2px solid #fff; height: 7px; margin-left: 8px; transform: rotate(45deg) translateY(-2px); width: 7px; transition: transform 0.3s ease; }',
            '#language-picker-toggle[aria-expanded="true"] #language-picker-chevron { transform: rotate(-135deg) translateY(2px); }',
            '#language-picker-menu { background: #fff; border-radius: 5px; box-shadow: 0 3px 10px rgba(0, 0, 0, .18); min-width: 218px; padding: 8px 0; position: absolute; right: 2px; top: calc(100% + 4px); animation: slideDown 0.2s ease-out; }',
            '@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }',
            '#language-picker-menu[hidden] { display: none; }',
            '#language-picker .language-picker-option { background: transparent; border: 0; color: #343a40; cursor: pointer; display: block; font: 20px/1.35 Arial, Helvetica, sans-serif; padding: 8px 32px; text-align: left; width: 100%; transition: background 0.2s ease; }',
            '#language-picker .language-picker-option:hover, #language-picker .language-picker-option:focus-visible { background: #f2f4f6; outline: none; }',
            '#language-picker .language-picker-option.active { background: #e3f2fd; color: #1976d2; font-weight: bold; }'
        ].join('\n');
        document.head.appendChild(style);

        picker = document.createElement('div');
        picker.id = 'language-picker';
        picker.className = 'notranslate';

        toggle = document.createElement('button');
        toggle.id = 'language-picker-toggle';
        toggle.type = 'button';
        toggle.setAttribute('aria-haspopup', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', 'language-picker-menu');

        label = document.createElement('span');
        label.id = 'language-label';
        toggle.appendChild(label);

        var chevron = document.createElement('span');
        chevron.id = 'language-picker-chevron';
        chevron.setAttribute('aria-hidden', 'true');
        toggle.appendChild(chevron);

        menu = document.createElement('div');
        menu.id = 'language-picker-menu';
        menu.setAttribute('role', 'menu');
        menu.hidden = true;

        languages.forEach(function (language) {
            var option = document.createElement('button');
            option.className = 'language-picker-option';
            option.type = 'button';
            option.setAttribute('role', 'menuitem');
            option.setAttribute('data-lang', language.code);
            option.textContent = language.label;
            
            // Mark current language as active
            if (language.code === currentLanguage) {
                option.classList.add('active');
            }
            
            option.addEventListener('click', function () {
                // Remove active class from all options
                var allOptions = menu.querySelectorAll('.language-picker-option');
                allOptions.forEach(function(opt) {
                    opt.classList.remove('active');
                });
                
                // Add active class to clicked option
                option.classList.add('active');
                
                setLanguage(language.code, true);
            });
            menu.appendChild(option);
        });

        toggle.addEventListener('click', function (event) {
            event.stopPropagation();
            menu.hidden = !menu.hidden;
            toggle.setAttribute('aria-expanded', String(!menu.hidden));
        });

        document.addEventListener('click', function (event) {
            if (!picker.contains(event.target)) {
                menu.hidden = true;
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !menu.hidden) {
                menu.hidden = true;
                toggle.setAttribute('aria-expanded', 'false');
                toggle.focus();
            }
        });

        picker.appendChild(toggle);
        picker.appendChild(menu);
        document.body.appendChild(picker);
    }

    function getInitialLanguage() {
        // Check URL parameter
        var urlParams = new URLSearchParams(window.location.search);
        var urlLang = urlParams.get('lang');
        if (urlLang) {
            var found = languages.find(function(l) { return l.code === urlLang; });
            if (found) return urlLang;
        }

        // Check localStorage
        var savedLang = localStorage.getItem('keri-language');
        if (savedLang) {
            var found = languages.find(function(l) { return l.code === savedLang; });
            if (found) return savedLang;
        }

        // Default to Vietnamese
        return 'vi';
    }

    function initialize() {
        currentLanguage = getInitialLanguage();
        createLanguagePicker();

        var urlParams = new URLSearchParams(window.location.search);
        var isVietnamesePage = /(?:^|\/)vi(?:\/index\.html)?\/?$/i.test(window.location.pathname);
        var explicitlyReturningToVietnamese = urlParams.get('lang') === 'vi' || isVietnamesePage;
        var homeUrl = new URL(getVietnameseHomeUrl());
        var isCanonicalHome = window.location.origin === homeUrl.origin
            && window.location.pathname === homeUrl.pathname
            && !window.location.search
            && !window.location.hash;

        if (currentLanguage === 'vi' && explicitlyReturningToVietnamese && !isCanonicalHome) {
            localStorage.setItem('keri-language', 'vi');
            window.location.replace(homeUrl.href);
            return;
        }
        
        // Load translations and apply them; language is selected by the page URL or saved preference.
        loadTranslations(function() {
            applyTranslations(currentLanguage);
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

    // Expose for debugging
    window.i18n = {
        t: t,
        setLanguage: setLanguage,
        getCurrentLanguage: function() { return currentLanguage; }
    };
})();
