#!/bin/bash
# Word Climb - keep this window open while students play.
cd "$(dirname "$0")"
export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Word Climb needs Node.js, a free program. It is not installed on this Mac."
  echo "  1. Go to https://nodejs.org and download the LTS version for macOS."
  echo "  2. Install it."
  echo "  3. Double-click this Start file again."
  echo ""
  read -n 1 -s -r -p "Press any key to close."
  exit 1
fi
node server.js
