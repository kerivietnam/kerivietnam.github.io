// RUN THIS IN BROWSER CONSOLE TO ADD data-i18n TO ALL REMAINING TEXTS
// Open index.html → Press F12 → Paste this code → Press Enter

(function() {
    console.log('🚀 Adding data-i18n attributes...');
    
    // Section 3
    var h2_3 = document.evaluate("//h2[contains(text(), '3. Phần mềm báo giá')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_3 && !h2_3.hasAttribute('data-i18n')) {
        h2_3.setAttribute('data-i18n', 'section3_title');
        console.log('✓ Added section3_title');
    }
    
    // Section 4
    var h2_4 = document.evaluate("//h2[contains(text(), '4. Phần mềm quản lý bé')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_4 && !h2_4.hasAttribute('data-i18n')) {
        h2_4.setAttribute('data-i18n', 'section4_title');
        console.log('✓ Added section4_title');
    }
    
    // Section 5
    var h2_5 = document.evaluate("//h2[contains(text(), '5. Tổ chức sự kiện')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_5 && !h2_5.hasAttribute('data-i18n')) {
        h2_5.setAttribute('data-i18n', 'section5_title');
        console.log('✓ Added section5_title');
    }
    
    // Section 6
    var h2_6 = document.evaluate("//h2[contains(text(), '6. Phần mềm quản lý phòng khám')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_6 && !h2_6.hasAttribute('data-i18n')) {
        h2_6.setAttribute('data-i18n', 'section6_title');
        console.log('✓ Added section6_title');
    }
    
    // Section 7
    var h2_7 = document.evaluate("//h2[contains(text(), '7. Bán hàng dịch vụ')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_7 && !h2_7.hasAttribute('data-i18n')) {
        h2_7.setAttribute('data-i18n', 'section7_title');
        console.log('✓ Added section7_title');
    }
    
    // Section 8
    var h2_8 = document.evaluate("//h2[contains(text(), '8. Quản lý văn thư')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_8 && !h2_8.hasAttribute('data-i18n')) {
        h2_8.setAttribute('data-i18n', 'section8_title');
        console.log('✓ Added section8_title');
    }
    
    // Section 9
    var h2_9 = document.evaluate("//h2[contains(text(), '9. Quản lý xuất khẩu')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (h2_9 && !h2_9.hasAttribute('data-i18n')) {
        h2_9.setAttribute('data-i18n', 'section9_title');
        console.log('✓ Added section9_title');
    }
    
    // Add data-i18n for all "Chất lượng tốt..." that don't have it
    var goodQuality = document.querySelectorAll('b, p');
    goodQuality.forEach(function(el) {
        if (el.textContent.trim().indexOf('Chất lượng tốt trong thời gian ngắn') >= 0 && !el.hasAttribute('data-i18n')) {
            el.setAttribute('data-i18n', 'good_quality');
            console.log('✓ Added good_quality');
        }
    });
    
    console.log('✅ DONE! Now test changing language.');
    console.log('💡 TIP: If it works, copy the HTML:');
    console.log('   1. Right-click <html> in Elements tab');
    console.log('   2. Select "Edit as HTML"');
    console.log('   3. Ctrl+A, Ctrl+C to copy all');
    console.log('   4. Paste into your index.html file');
})();
