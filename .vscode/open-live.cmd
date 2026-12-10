@echo off
cd /d "%~dp0.."
node ".vscode/live-preview.mjs" "%~1"
