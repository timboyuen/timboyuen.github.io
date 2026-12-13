#!/usr/bin/env sh
# Start the timboyuen.com preview server (macOS / Linux / Git Bash).
# Opens http://localhost:4321 in your browser. Press Ctrl+C to stop.
cd "$(dirname "$0")" || exit 1

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Get the LTS version from https://nodejs.org and run this again."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "First run: installing packages, this takes a minute..."
  npm install || { echo "npm install failed."; exit 1; }
fi

echo ""
echo " Starting preview at http://localhost:4321  (Ctrl+C to stop)"
echo " Edit files in src/ and the page reloads. New pictures in media/: restart this."
echo ""
exec npm run dev -- --open
