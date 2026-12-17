#!/bin/bash
# Word Climb - keep this window open while students play.
# Start it from a terminal:  ./"Start Word Climb (Ubuntu).sh"
# (or right-click the file in Files and choose "Run as a Program").
cd "$(dirname "$0")"
pause() { echo ""; read -n 1 -s -r -p "Press any key to close."; echo ""; }
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Word Climb needs Node.js (version 18 or newer). It is not installed."
  echo "  Install it with ONE of these, then start Word Climb again:"
  echo "    sudo snap install node --classic --channel=22"
  echo "    (or download the LTS version from https://nodejs.org)"
  pause; exit 1
fi
MAJOR=$(node -p "process.versions.node.split('.')[0]")
if [ "$MAJOR" -lt 18 ]; then
  echo ""
  echo "  This computer has Node.js $(node -v), which is too old. Word Climb needs version 18 or newer."
  echo "  Update it with:  sudo snap install node --classic --channel=22"
  echo "  (Ubuntu's own 'apt install nodejs' is often too old.)"
  pause; exit 1
fi
if command -v ufw >/dev/null 2>&1 && sudo -n ufw status 2>/dev/null | grep -q "Status: active"; then
  echo "  Note: the Ubuntu firewall is on. If students cannot connect, run:  sudo ufw allow 8080/tcp"
fi
node server.js
echo ""
echo "Word Climb has stopped."
pause
