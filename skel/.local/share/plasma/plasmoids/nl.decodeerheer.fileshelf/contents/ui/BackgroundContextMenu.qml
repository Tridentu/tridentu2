import QtQuick
import "../lib/org/fileshelf/private" as Shelf

// Menu on empty space: Paste, Select All, Selection Mode, Open Shelf Folder, Clear Shelf…
Shelf.ContextMenu {
    function show(visualParent, x, y) {
        openForBackground(visualParent, x, y);
    }
}
