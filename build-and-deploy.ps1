# Build and Deploy Script for Nature Quest Travel
# This script builds the React app and copies all necessary files

Write-Host "🚀 Building Nature Quest Travel Website..." -ForegroundColor Green
Write-Host ""

# Step 1: Build the React app
Write-Host "Step 1: Building React app..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ React app built successfully!" -ForegroundColor Green

# Step 2: Copy PHP files to dist folder
Write-Host "Step 2: Copying PHP files..." -ForegroundColor Yellow

# Copy PHP mail files
Copy-Item "send_mail.php" -Destination "dist\" -Force
Copy-Item "send_mail_debug.php" -Destination "dist\" -Force

# Copy PHPMailer folder
if (Test-Path "dist\PHPMailer") {
    Remove-Item "dist\PHPMailer" -Recurse -Force
}
Copy-Item "PHPMailer" -Destination "dist\" -Recurse -Force

Write-Host "✅ PHP files copied successfully!" -ForegroundColor Green

# Step 3: Show what's in dist folder
Write-Host ""
Write-Host "📁 Your dist folder now contains:" -ForegroundColor Cyan
Get-ChildItem "dist\" | ForEach-Object {
    if ($_.PSIsContainer) {
        Write-Host "📁 $($_.Name)/" -ForegroundColor Blue
    } else {
        $size = [math]::Round($_.Length / 1KB, 2)
        Write-Host "📄 $($_.Name) ($size KB)" -ForegroundColor White
    }
}

Write-Host ""
Write-Host "🎉 Build completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "📦 DEPLOYMENT INSTRUCTIONS:" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "1. Upload ALL files from the 'dist' folder to your Hostinger hosting"
Write-Host "2. Make sure PHP is enabled on your Hostinger account"
Write-Host "3. Test the contact forms on your live website"
Write-Host "4. Check emails at: info@naturequesttravels.com"
Write-Host ""
Write-Host "Files included in build:" -ForegroundColor Cyan
Write-Host "✅ React app files (HTML, CSS, JS)"
Write-Host "✅ PHP mail scripts"
Write-Host "✅ PHPMailer library"
Write-Host "========================================" -ForegroundColor Yellow

# Ask user if they want to open the dist folder
$openFolder = Read-Host "`nDo you want to open the dist folder? (y/n)"
if ($openFolder -eq 'y' -or $openFolder -eq 'Y') {
    Start-Process "dist\"
}

Write-Host "`n🚀 Ready for deployment!" -ForegroundColor Green
