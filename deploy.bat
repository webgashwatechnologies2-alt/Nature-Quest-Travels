@echo off
echo Building Nature Quest Travel Website...
echo.

REM Step 1: Build the React app
echo Step 1: Building React app...
npm run build

REM Step 2: Copy PHP files to dist folder
echo Step 2: Copying PHP files...
copy send_mail.php dist\
copy send_mail_debug.php dist\
xcopy PHPMailer dist\PHPMailer /E /I /Y

REM Step 3: Show what's in dist folder
echo.
echo Build completed! Your dist folder contains:
dir dist

echo.
echo ========================================
echo DEPLOYMENT INSTRUCTIONS:
echo ========================================
echo 1. Upload ALL files from the 'dist' folder to your Hostinger hosting
echo 2. Make sure PHP is enabled on your Hostinger account
echo 3. Test the contact forms on your live website
echo 4. Check emails at: info@naturequesttravels.com
echo.
echo Files included in build:
echo - React app files (HTML, CSS, JS)
echo - PHP mail scripts
echo - PHPMailer library
echo ========================================

pause
