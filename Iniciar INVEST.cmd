@echo off
cd /d "%~dp0"
echo INVEST - versao otimizada para o iPhone
echo Mantem esta janela aberta enquanto usas a app no iPhone.
echo.
npm run build && npm run serve
pause
