import QtQuick
import "../lib/org/fileshelf/private" as Shelf

// Item menu. The C++ side builds a native QMenu so "Open With", service menus
// and Share are the real system ones (KFileItemActions).
Shelf.ContextMenu {
    function show(urls, visualParent, x, y) {
        openForItems(urls, visualParent, x, y);
    }
}
