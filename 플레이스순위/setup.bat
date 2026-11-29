@echo off
chcp 65001 >nul
cd /d %~dp0
echo [1/2] 파이썬 패키지 설치 (Python 3.10 이상 필요: https://www.python.org)
python -m pip install --upgrade playwright || goto :err
echo [2/2] 크롬(Chromium) 설치
python -m playwright install chromium || goto :err
echo 설치 완료. run.bat 을 실행하세요.
pause & exit /b 0
:err
echo 설치 실패. Python 설치 시 "Add python.exe to PATH" 체크했는지 확인하세요.
pause & exit /b 1
