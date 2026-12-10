@echo off
REM ------------------------------------------------------------
REM  Optional local server for the portfolio (no install needed
REM  if Python is already on your PC). You can also simply
REM  double-click index.html - the site works without a server.
REM ------------------------------------------------------------
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  echo Starting local server at http://localhost:8000
  echo Press Ctrl+C to stop.
  start "" http://localhost:8000
  REM "no-store" stops the browser from showing old cached files after you edit them
  python -c "import http.server as h;o=h.SimpleHTTPRequestHandler.end_headers;h.SimpleHTTPRequestHandler.end_headers=lambda s:(s.send_header('Cache-Control','no-store'),o(s));h.test(HandlerClass=h.SimpleHTTPRequestHandler,port=8000,bind='127.0.0.1')"
) else (
  echo Python was not found. Opening index.html directly instead...
  start "" "%~dp0index.html"
)
