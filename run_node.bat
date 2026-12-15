@echo off
goto #_undefined_# 2>nul || title %COMSPEC% & node.exe "%~dp0server.js"