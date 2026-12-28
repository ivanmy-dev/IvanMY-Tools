@echo off
title Empaquetar IvànMY Tools para itch.io
cd /d "%~dp0"
node pack-itchio.mjs
if errorlevel 1 (
  pause
) else (
  echo.
  echo Listo para subir IvanMYTools_itchio_web.zip a itch.io!
  timeout /t 4 >nul
)
