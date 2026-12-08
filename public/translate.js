(function () {
    var languages = [
        { code: 'vi', label: 'Tiếng Việt' },
        { code: 'en', label: 'English' },
        { code: 'de', label: 'Deutsch' },
        { code: 'fr', label: 'Français' },
        { code: 'ja', label: '日本語' },
        { code: 'ko', label: '한국어' }
    ];
    var languageAliases = {
        jp: 'ja'
    };
    var picker;
    var label;
    var menu;
    var toggle;
    var status;
    var selectedLanguage;
    var widgetApplyRequest = 0;

    function normalizeLanguageCode(code) {
        if (!code) {
            return '';
        }

        var baseCode = String(code).trim().toLowerCase().replace(/_/g, '-').split('-')[0];
        return languageAliases[baseCode] || baseCode;
    }

    function updateLanguageQuery(language) {
        if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
            return;
        }

        var url = new URL(window.location.href);
        url.searchParams.set('lang', language.code);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }

    function applyLanguageToWidget(language, requestId, attempt) {
        if (requestId !== widgetApplyRequest) {
            return;
        }

        var combo = document.querySelector('#google_translate_element .goog-te-combo')
            || document.querySelector('.goog-te-combo');
        
        // For Vietnamese (original language), we use empty string to show original content
        // For other languages including English, we use the language code
        var code = language.code === 'vi' ? '' : language.code;
        
        // Check if combo exists first
        if (!combo) {
            if (attempt >= 50) {
                status.textContent = 'Không tải được Google Dịch. Hãy kiểm tra kết nối rồi thử lại.';
                status.hidden = false;
                console.error('Google Translate widget did not become ready.');
                return;
            }

            status.textContent = 'Đang kết nối dịch vụ dịch…';
            status.hidden = false;
            window.setTimeout(function () {
                applyLanguageToWidget(language, requestId, attempt + 1);
            }, 200);
            return;
        }
        
        // For Vietnamese (empty code), always allow
        // For other languages, check if the option exists
        var languageAvailable = code === '' || Array.prototype.some.call(combo.options, function (option) {
            return option.value === code;
        });
        
        if (!languageAvailable) {
            if (attempt >= 50) {
                status.textContent = 'Ngôn ngữ này hiện không được hỗ trợ.';
                status.hidden = false;
                console.error('Google Translate widget does not support ' + language.code + '.');
                return;
            }

            status.textContent = 'Đang kết nối dịch vụ dịch…';
            status.hidden = false;
            window.setTimeout(function () {
                applyLanguageToWidget(language, requestId, attempt + 1);
            }, 200);
            return;
        }

        combo.value = code;
        combo.dispatchEvent(new Event('change'));
        status.hidden = true;
    }

    function requestWidgetLanguage(language) {
        var requestId = ++widgetApplyRequest;
        applyLanguageToWidget(language, requestId, 0);
    }

    function setLanguage(language, updateUrl) {
        selectedLanguage = language;
        localStorage.setItem('keri-language', language.code);
        if (updateUrl) {
            updateLanguageQuery(language);
        }

        label.textContent = language.label;
        document.documentElement.lang = language.code;
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        requestWidgetLanguage(language);
    }

    function loadGoogleTranslateWidget() {
        var container = document.createElement('div');
        container.id = 'google_translate_element';
        container.setAttribute('aria-hidden', 'true');
        document.body.appendChild(container);

        window.googleTranslateElementInit = function () {
            new window.google.translate.TranslateElement({
                pageLanguage: 'vi',
                includedLanguages: 'vi,en,de,fr,ja,ko',
                autoDisplay: false
            }, 'google_translate_element');
            requestWidgetLanguage(selectedLanguage);
        };

        var script = document.createElement('script');
        script.async = true;
        script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        script.onerror = function () {
            status.textContent = 'Không tải được Google Dịch. Hãy kiểm tra kết nối rồi thử lại.';
            status.hidden = false;
            console.error('Could not load the Google Translate widget script.');
        };
        document.head.appendChild(script);
    }

    function createLanguagePicker() {
        var style = document.createElement('style');
        style.textContent = [
            '#language-picker { position: fixed; top: 28px; right: 28px; z-index: 2147483647; font-family: Arial, Helvetica, sans-serif; }',
            'html.translated-ltr #language-picker, html.translated-rtl #language-picker { top: 76px; }',
            '#google_translate_element { height: 1px; left: -10000px; overflow: hidden; position: fixed; top: 0; width: 1px; }',
            '#language-picker-toggle { align-items: center; background: #71859f; border: 2px solid #fff; border-radius: 7px; box-shadow: 0 0 0 2px rgba(32, 48, 66, .55); box-sizing: border-box; color: #fff; cursor: pointer; display: flex; font-size: 20px; height: 50px; justify-content: space-between; padding: 8px 22px; width: 166px; }',
            '#language-picker-toggle:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }',
            '#language-picker-chevron { border-bottom: 2px solid #fff; border-right: 2px solid #fff; height: 7px; margin-left: 8px; transform: rotate(45deg) translateY(-2px); width: 7px; }',
            '#language-picker-menu { background: #fff; border-radius: 5px; box-shadow: 0 3px 10px rgba(0, 0, 0, .18); min-width: 218px; padding: 8px 0; position: absolute; right: 2px; top: calc(100% + 4px); }',
            '#language-picker-menu[hidden], #language-picker-status[hidden] { display: none; }',
            '#language-picker .language-picker-option { background: transparent; border: 0; color: #343a40; cursor: pointer; display: block; font: 20px/1.35 Arial, Helvetica, sans-serif; padding: 8px 32px; text-align: left; width: 100%; }',
            '#language-picker .language-picker-option:hover, #language-picker .language-picker-option:focus-visible { background: #f2f4f6; outline: none; }',
            '#language-picker-status { background: #fff; border-radius: 5px; box-shadow: 0 3px 10px rgba(0, 0, 0, .18); color: #343a40; font-size: 13px; margin-top: 8px; padding: 8px 10px; }'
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
            option.textContent = language.label;
            option.addEventListener('click', function () {
                setLanguage(language, true);
            });
            menu.appendChild(option);
        });

        status = document.createElement('div');
        status.id = 'language-picker-status';
        status.setAttribute('aria-live', 'polite');
        status.hidden = true;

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
        picker.appendChild(status);
        document.body.appendChild(picker);
    }

    function initialize() {
        createLanguagePicker();

        var requestedLanguage = normalizeLanguageCode(
            new URLSearchParams(window.location.search).get('lang')
        );
        var language = languages.filter(function (item) {
            return item.code === requestedLanguage;
        })[0];
        if (!language) {
            var savedLanguage = normalizeLanguageCode(
                localStorage.getItem('keri-language') || 'vi'
            );
            language = languages.filter(function (item) {
                return item.code === savedLanguage;
            })[0] || languages[0];
        } else {
            localStorage.setItem('keri-language', language.code);
        }

        selectedLanguage = language;
        label.textContent = language.label;
        document.documentElement.lang = language.code;
        loadGoogleTranslateWidget();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
