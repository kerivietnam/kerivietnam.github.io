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
    var vietnameseOverrides = {
        'Android App': 'Ứng dụng Android',
        'iOS App': 'Ứng dụng iOS',
        'Windows Desktop App': 'Ứng dụng máy tính Windows',
        'MACOS App': 'Ứng dụng macOS',
        'Background Processing Batch': 'Xử lý nền theo lô',
        'Your browser does not support the video tag.': 'Trình duyệt của bạn không hỗ trợ phát video.',
        'HOT': 'NỔI BẬT'
    };
    var translationOverrides = {
        ja: {
            'Công ty Keri thành lập ngày 04/04/2019, hoạt động trong lĩnh vực công nghệ thông tin và truyền thông.':
                'Keri社は2019年4月4日に設立され、情報通信技術分野で事業を展開しています。',
            '2. Công ty Keri viết những phần mềm loại gì và thể loại nào?':
                '2. Keri社はどのような種類のソフトウェアを開発していますか？',
            'Bán phần mềm dạng dịch vụ (SaaS)': 'サービスとしてのソフトウェア（SaaS）',
            WEB: 'Web',
            WINDOWS: 'Windows',
            MAC: 'macOS',
            LINUX: 'Linux',
            ANDROID: 'Android',
            IOS: 'iOS',
            'CÔNG TY TNHH GIẢI PHÁP PHẦN MỀM ĐIỆN TOÁN ĐÁM MÂY KERI- MST: 0315609853':
                'KERIクラウドコンピューティングソフトウェアソリューション有限責任会社 - 税コード: 0315609853',
            'Trụ Sở: Tòa Nhà Sbi, Lô 6b, Đường Số 3, Công Viên Phần Mềm Quang Trung, Phường Tân Chánh Hiệp, Quận 12, Thành Phố Hồ Chí Minh, Việt Nam':
                '本社: SBIビル、6B区画、3番通り、クアンチュン・ソフトウェアパーク、タンチャインヒエップ坊、12区、ホーチミン市、ベトナム',
            'Điện thoại': '電話',
            'Kỹ thuật: 0337099459': '技術サポート: 0337099459'
        }
    };
    var units = [];
    var activeRequest = 0;
    var picker;
    var label;
    var menu;
    var toggle;
    var status;

    function normalizeLanguageCode(code) {
        if (!code) {
            return '';
        }

        var baseCode = String(code).trim().toLowerCase().replace(/_/g, '-').split('-')[0];
        return languageAliases[baseCode] || baseCode;
    }

    function addUnit(node, value, isElement) {
        if (!value || !value.trim()) {
            return;
        }

        var leading = value.match(/^\s*/)[0];
        var trailing = value.match(/\s*$/)[0];
        var text = value.trim().replace(/\s+/g, ' ');
        if (!text) {
            return;
        }

        units.push({
            node: node,
            isElement: isElement,
            group: getFaqGroup(node),
            original: value,
            leading: leading,
            trailing: trailing,
            text: text
        });
    }

    function getFaqGroup(node) {
        var element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
        return element.closest('#nmhp-card-faq-accordion li');
    }

    function collectUnits() {
        var ignored = 'script,style,noscript,svg,iframe,canvas,textarea,input,select,option,#language-picker,[aria-hidden="true"]';
        var elements = document.body.querySelectorAll('*');
        var pageTitle = document.querySelector('title');

        if (pageTitle) {
            addUnit(pageTitle, pageTitle.textContent, true);
        }

        Array.prototype.forEach.call(elements, function (element) {
            if (element.closest(ignored)) {
                return;
            }

            if (element.children.length === 0) {
                addUnit(element, element.textContent, true);
                return;
            }

            Array.prototype.forEach.call(element.childNodes, function (node) {
                if (node.nodeType === Node.TEXT_NODE) {
                    addUnit(node, node.nodeValue, false);
                }
            });
        });
    }

    function setUnitContent(unit, value) {
        if (unit.isElement) {
            unit.node.textContent = value;
        } else {
            unit.node.nodeValue = value;
        }
    }

    function restoreUnits() {
        units.forEach(function (unit) {
            setUnitContent(unit, unit.original);
        });
    }

    function applyVietnameseOverrides() {
        units.forEach(function (unit) {
            var value = vietnameseOverrides[unit.text];
            if (value) {
                setUnitContent(unit, unit.leading + value + unit.trailing);
            }
        });
    }

    function makeBatches() {
        var batches = [];
        var batch = [];
        var length = 0;
        var group = null;

        units.forEach(function (unit) {
            var nextLength = unit.text.length + (batch.length ? 1 : 0);
            if (batch.length && (unit.group !== group || length + nextLength > 1400)) {
                batches.push(batch);
                batch = [];
                length = 0;
                nextLength = unit.text.length;
            }

            if (!batch.length) {
                group = unit.group;
            }
            batch.push(unit);
            length += nextLength;
        });

        if (batch.length) {
            batches.push(batch);
        }

        return batches;
    }

    function translateBatch(batch, language) {
        var query = batch.map(function (unit) {
            return unit.text;
        }).join('\n');
        var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=vi&tl='
            + encodeURIComponent(language) + '&dt=t&q=' + encodeURIComponent(query);

        return fetch(url).then(function (response) {
            if (!response.ok) {
                throw new Error('Translation request failed with status ' + response.status);
            }
            return response.json();
        }).then(function (result) {
            if (!result[0] || !Array.isArray(result[0])) {
                throw new Error('Translation response did not contain translated text');
            }

            var lines = result[0].map(function (segment) {
                return segment[0];
            }).join('').split(/\r?\n/);

            if (lines.length !== batch.length) {
                throw new Error('Translation response did not preserve text boundaries');
            }

            return lines.map(function (line) {
                return line.trim();
            });
        });
    }

    function translateUnits(language, requestId) {
        var batches = makeBatches();
        return Promise.all(batches.map(function (batch) {
            return translateBatch(batch, language);
        })).then(function (translatedBatches) {
            if (requestId !== activeRequest) {
                return;
            }

            var translated = Array.prototype.concat.apply([], translatedBatches);
            var overrides = translationOverrides[language] || {};
            units.forEach(function (unit, index) {
                var value = unit.leading + (overrides[unit.text] || translated[index]) + unit.trailing;
                setUnitContent(unit, value);
            });
        });
    }

    function updateLanguageQuery(language) {
        if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
            return;
        }

        var url = new URL(window.location.href);
        url.searchParams.set('lang', language.code);
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }

    function setLanguage(language, updateUrl) {
        var requestId = ++activeRequest;
        localStorage.setItem('keri-language', language.code);
        if (updateUrl) {
            updateLanguageQuery(language);
        }
        label.textContent = language.label;
        document.documentElement.lang = language.code;
        menu.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        restoreUnits();

        if (language.code === 'vi') {
            applyVietnameseOverrides();
            status.hidden = true;
            return;
        }

        status.textContent = 'Đang dịch…';
        status.hidden = false;
        translateUnits(language.code, requestId).then(function () {
            if (requestId === activeRequest) {
                status.hidden = true;
            }
        }).catch(function (error) {
            if (requestId === activeRequest) {
                status.textContent = 'Không thể dịch đầy đủ. Hãy thử lại.';
                status.hidden = false;
                console.error('Page translation failed:', error);
            }
        });
    }

    function createLanguagePicker() {
        var style = document.createElement('style');
        style.textContent = [
            '#language-picker { position: fixed; top: 28px; right: 28px; z-index: 2147483647; font-family: Arial, Helvetica, sans-serif; }',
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
        collectUnits();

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

        label.textContent = language.label;
        document.documentElement.lang = language.code;
        if (language.code !== 'vi') {
            setLanguage(language, false);
        } else {
            applyVietnameseOverrides();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
})();
