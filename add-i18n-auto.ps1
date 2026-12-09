# PowerShell script to add data-i18n attributes automatically
$htmlFile = "c:\xampp\htdocs\kerivietnam.github.io\index.html"
$content = Get-Content $htmlFile -Raw -Encoding UTF8

# Section 3
$content = $content -replace '(<h2[^>]*>)\s*3\. Phần mềm báo giá kiểm định', '$1<span data-i18n="section3_title">3. Phần mềm báo giá kiểm định</span>'
$content = $content -replace '(<b>Chất lượng tốt trong thời gian ngắn</b>)', '<b data-i18n="good_quality">Chất lượng tốt trong thời gian ngắn</b>'

# Section 4
$content = $content -replace '(<h2[^>]*>)\s*4\. Phần mềm quản lý bé trường mầm non', '$1<span data-i18n="section4_title">4. Phần mềm quản lý bé trường mầm non</span>'

# Section 5
$content = $content -replace '(<h2[^>]*>)\s*5\. Tổ chức sự kiện', '$1<span data-i18n="section5_title">5. Tổ chức sự kiện</span>'

# Section 6
$content = $content -replace '(<h2[^>]*>)\s*6\. Phần mềm quản lý phòng khám', '$1<span data-i18n="section6_title">6. Phần mềm quản lý phòng khám</span>'

# Section 7
$content = $content -replace '(<h2[^>]*>)\s*7\. Bán hàng dịch vụ ô tô', '$1<span data-i18n="section7_title">7. Bán hàng dịch vụ ô tô</span>'

# Section 8
$content = $content -replace '(<h2[^>]*>)\s*8\. Quản lý văn thư', '$1<span data-i18n="section8_title">8. Quản lý văn thư</span>'

# Section 9
$content = $content -replace '(<h2[^>]*>)\s*9\. Quản lý xuất khẩu lao động', '$1<span data-i18n="section9_title">9. Quản lý xuất khẩu lao động</span>'

# Save
$content | Set-Content $htmlFile -Encoding UTF8 -NoNewline
Write-Host "✅ Done! Added data-i18n to sections 3-9" -ForegroundColor Green
