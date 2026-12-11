@echo off
REM Double-click to run Vruddh Saathi on this computer. Needs Python (you have it with Anaconda).
cd /d "%~dp0"
start "" http://localhost:8080
python -m http.server 8080
