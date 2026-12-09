// Auto Translation Helper - Run this in browser console to add data-i18n to all text elements
(function() {
    console.log('🚀 Auto Translation Helper Started');
    
    var counter = 0;
    var translations = {};
    
    // Function to generate key from text
    function generateKey(text) {
        return 'auto_' + text.toLowerCase()
            .replace(/[^a-z0-9]/g, '_')
            .replace(/_+/g, '_')
            .substring(0, 50);
    }
    
    // Function to check if element should be translated
    function shouldTranslate(element) {
        // Skip if already has data-i18n
        if (element.hasAttribute('data-i18n')) return false;
        
        // Skip script, style, etc
        var tagName = element.tagName.toLowerCase();
        if (['script', 'style', 'noscript', 'iframe'].indexOf(tagName) >= 0) return false;
        
        // Must have text content
        var text = element.textContent.trim();
        if (!text || text.length < 2) return false;
        
        // Skip if only contains child elements text
        var directText = '';
        for (var i = 0; i < element.childNodes.length; i++) {
            if (element.childNodes[i].nodeType === 3) { // Text node
                directText += element.childNodes[i].textContent;
            }
        }
        directText = directText.trim();
        
        return directText.length > 0;
    }
    
    // Find all text elements
    function findTextElements(root) {
        var elements = [];
        var walker = document.createTreeWalker(
            root,
            NodeFilter.SHOW_ELEMENT,
            null,
            false
        );
        
        while (walker.nextNode()) {
            var node = walker.currentNode;
            if (shouldTranslate(node)) {
                elements.push(node);
            }
        }
        
        return elements;
    }
    
    // Main process
    var mainContent = document.querySelector('body');
    var textElements = findTextElements(mainContent);
    
    console.log('📝 Found ' + textElements.length + ' text elements');
    
    textElements.forEach(function(element) {
        var text = element.textContent.trim();
        var key = generateKey(text);
        
        // Add unique number if key exists
        var originalKey = key;
        var num = 1;
        while (translations[key]) {
            key = originalKey + '_' + num;
            num++;
        }
        
        translations[key] = text;
        element.setAttribute('data-i18n', key);
        counter++;
    });
    
    console.log('✅ Added data-i18n to ' + counter + ' elements');
    console.log('📋 Translations object:', translations);
    console.log('💾 Copy this JSON:', JSON.stringify(translations, null, 2));
    
    return {
        count: counter,
        translations: translations
    };
})();
