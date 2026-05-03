@echo off
REM Start the Node server in a new command window
cd /d "%~dp0"
start "GraphicStudio Server" cmd /k "npm run start"