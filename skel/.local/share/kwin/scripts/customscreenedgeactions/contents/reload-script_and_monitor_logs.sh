#!/usr/bin/env bash
# helper to reload custom KWin script and tail logs

SCRIPT_ID="customscreenedgeactions"
SCRIPT_PATH="$HOME/.local/share/kwin/scripts/$SCRIPT_ID/contents/code/main.js"

echo "Unloading old instance..."
qdbus org.kde.KWin /Scripting org.kde.kwin.Scripting.unloadScript "$SCRIPT_ID" || true

echo "Loading $SCRIPT_PATH ..."
qdbus org.kde.KWin /Scripting org.kde.kwin.Scripting.loadScript "$SCRIPT_PATH" "$SCRIPT_ID"

echo "Forcing KWin reconfigure..."
qdbus org.kde.KWin /KWin reconfigure

echo "Tailing logs (kwin_scripting + js)..."
echo "Move cursor to screen edges/corners to test."
journalctl --user -f -o cat | grep -E "kwin_scripting|customscreenedge"
#journalctl --user -f QT_CATEGORY=js QT_CATEGORY=kwin_scripting
