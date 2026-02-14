@echo off
echo Building standalone app...
call npm run build:standalone
echo.
echo Opening SEO Booster...
start "" "dist-standalone\index.html"
echo.
echo The app is now open in your browser.
echo You can also double-click dist-standalone\index.html anytime.
pause
