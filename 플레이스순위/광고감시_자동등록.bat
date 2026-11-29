@echo off
chcp 65001 >nul
cd /d %~dp0
schtasks /Create /SC HOURLY /MO 1 /ST 00:10 /TN "네이버광고감시" /TR "\"%~dp0광고감시.bat\" auto" /F
echo 매시 10분마다 광고 감시가 실행됩니다. 해제: schtasks /Delete /TN "네이버광고감시" /F
pause
