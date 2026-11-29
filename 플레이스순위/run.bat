@echo off
chcp 65001 >nul
cd /d %~dp0
python rank.py %*
if "%~1"=="" pause
