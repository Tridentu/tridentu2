import QtQuick
import QtQuick.Layouts
import QtQuick.Controls as QQC2
import org.kde.plasma.plasmoid
import org.kde.plasma.core as PlasmaCore
import org.kde.kirigami as Kirigami
import org.kde.plasma.components as PlasmaComponents
import org.kde.draganddrop as DragDrop
import "../lib/org/fileshelf/private" as Shelf

Item {
    id: full

    readonly property Shelf.ShelfModel shelfModel: root.shelfModel
    readonly property Shelf.FileOps fileOps: root.fileOps
    readonly property Shelf.ClipboardHelper clipboard: root.clipboard
    readonly property Shelf.TargetsModel targets: root.targets

    property int renamingRow: -1
    property int anchorRow: -1
    property bool sheetOpen: false
    property bool draggingOut: false

    readonly property int count: shelfModel.count
    readonly property int selectedCount: shelfModel.selectedCount
    // Like Dolphin, the column count follows the width; 4 at the default width.
    // Based on the outer area, not the GridView, so a scrollbar appearing
    // can't feed back into the column count.
    readonly property real minCellWidth: Kirigami.Units.gridUnit * 5.5
    readonly property real gridWidth: gridArea.width - Kirigami.Units.smallSpacing * 2 - Kirigami.Units.gridUnit
    readonly property int columns: Math.max(1, Math.floor(gridWidth / minCellWidth))
    readonly property real cellHeight: Kirigami.Units.gridUnit * 6.5
    readonly property real defaultGridHeight: Kirigami.Units.gridUnit * 17
    // Everything in the column except the grid (header, strips, sheet, footer).
    readonly property real chromeHeight: column.implicitHeight - gridArea.Layout.preferredHeight

    // Only minimum and default sizes: no maximum, so the popup can be resized
    // (Plasma remembers the size the user drags it to). The grid takes up the
    // extra room.
    Layout.minimumWidth: Kirigami.Units.gridUnit * 14
    Layout.preferredWidth: Kirigami.Units.gridUnit * 25
    Layout.minimumHeight: chromeHeight + cellHeight + Kirigami.Units.smallSpacing * 2
    Layout.preferredHeight: column.implicitHeight

    focus: true

    // ---- helpers ----------------------------------------------------------

    function plural(n) {
        return i18np("1 file", "%1 files", n);
    }

    /// What keyboard actions apply to: the selection, or the current item.
    function actionUrls() {
        if (selectedCount > 0) {
            return shelfModel.selectedUrls;
        }
        if (grid.currentIndex >= 0 && grid.currentIndex < count) {
            return [shelfModel.urlAt(grid.currentIndex)];
        }
        return [];
    }

    function sendUrls() {
        return selectedCount > 0 ? shelfModel.selectedUrls : shelfModel.allUrls;
    }

    function startRename(row) {
        if (row < 0 || row >= count) {
            return;
        }
        grid.currentIndex = row;
        grid.positionViewAtIndex(row, GridView.Contain);
        renamingRow = row;
    }

    function runAction(action, urls) {
        switch (action) {
        case "open":
            fileOps.open(urls);
            break;
        case "cut":
            clipboard.copyUrls(urls, true);
            break;
        case "copy":
            clipboard.copyUrls(urls, false);
            break;
        case "copyLocation":
            clipboard.copyLocations(urls);
            break;
        case "rename":
            if (urls.length === 1) {
                startRename(shelfModel.rowForUrl(urls[0]));
            }
            break;
        case "trash":
            fileOps.trash(urls, false);
            break;
        case "delete":
            if (urls.length > 0) {
                deleteDialog.urls = urls;
                deleteDialog.open();
            }
            break;
        case "openContainingFolder":
            fileOps.openContainingFolder(urls);
            break;
        case "properties":
            fileOps.showProperties(urls);
            break;
        case "paste":
            root.paste();
            break;
        case "selectAll":
            shelfModel.selectAll();
            break;
        case "openShelfFolder":
            fileOps.openShelfFolder();
            break;
        case "clearShelf":
            if (count > 0) {
                clearDialog.open();
            }
            break;
        }
    }

    function send(backend, targetId, urls) {
        sheetOpen = false;
        targets.send(backend, targetId, urls);
    }

    function tileClicked(row, modifiers) {
        grid.currentIndex = row;
        grid.forceActiveFocus();
        if (modifiers & Qt.ControlModifier) {
            shelfModel.toggleSelected(row);
            anchorRow = row;
        } else if ((modifiers & Qt.ShiftModifier) && anchorRow >= 0) {
            shelfModel.selectRange(anchorRow, row, false);
        } else {
            shelfModel.selectOnly(row);
            anchorRow = row;
        }
    }

    function moveCurrent(key, shift) {
        if (count === 0) {
            return;
        }
        if (grid.currentIndex < 0) {
            grid.currentIndex = 0;
        } else {
            switch (key) {
            case Qt.Key_Left: grid.moveCurrentIndexLeft(); break;
            case Qt.Key_Right: grid.moveCurrentIndexRight(); break;
            case Qt.Key_Up: grid.moveCurrentIndexUp(); break;
            case Qt.Key_Down: grid.moveCurrentIndexDown(); break;
            case Qt.Key_Home: grid.currentIndex = 0; break;
            case Qt.Key_End: grid.currentIndex = count - 1; break;
            }
        }
        if (shift && anchorRow >= 0) {
            shelfModel.selectRange(anchorRow, grid.currentIndex, false);
        } else {
            shelfModel.selectOnly(grid.currentIndex);
            anchorRow = grid.currentIndex;
        }
    }

    function handleKey(event) {
        const ctrl = event.modifiers & Qt.ControlModifier;
        const shift = event.modifiers & Qt.ShiftModifier;
        const alt = event.modifiers & Qt.AltModifier;

        switch (event.key) {
        case Qt.Key_Return:
        case Qt.Key_Enter:
            runAction(alt ? "properties" : "open", actionUrls());
            break;
        case Qt.Key_F2:
            runAction("rename", actionUrls());
            break;
        case Qt.Key_Delete:
            runAction(shift ? "delete" : "trash", actionUrls());
            break;
        case Qt.Key_Space:
            // Toggle the current item without touching the rest (Ctrl+Space in Dolphin).
            if (grid.currentIndex >= 0) {
                shelfModel.toggleSelected(grid.currentIndex);
                anchorRow = grid.currentIndex;
            }
            break;
        case Qt.Key_Escape:
            if (sheetOpen) {
                sheetOpen = false;
            } else if (selectedCount > 0) {
                shelfModel.clearSelection();
            } else {
                root.expanded = false;
            }
            break;
        case Qt.Key_A:
            if (!ctrl) return false;
            shelfModel.selectAll();
            break;
        case Qt.Key_C:
            if (!ctrl) return false;
            runAction(alt ? "copyLocation" : "copy", actionUrls());
            break;
        case Qt.Key_X:
            if (!ctrl) return false;
            runAction("cut", actionUrls());
            break;
        case Qt.Key_V:
            if (!ctrl) return false;
            root.paste();
            break;
        case Qt.Key_Left:
        case Qt.Key_Right:
        case Qt.Key_Up:
        case Qt.Key_Down:
        case Qt.Key_Home:
        case Qt.Key_End:
            moveCurrent(event.key, shift);
            break;
        default:
            return false;
        }
        return true;
    }

    Connections {
        target: root
        function onExpandedChanged() {
            if (root.expanded) {
                grid.forceActiveFocus();
            } else {
                full.sheetOpen = false;
                full.renamingRow = -1;
            }
        }
        function onToastRequested(text, undoable) {
            toast.show(text, undoable);
        }
    }

    Connections {
        target: full.shelfModel
        function onCountChanged() {
            if (full.renamingRow >= full.count) {
                full.renamingRow = -1;
            }
            if (full.count === 0) {
                full.sheetOpen = false;
            }
        }
    }

    // ---- menus and dialogs ------------------------------------------------

    FileContextMenu {
        id: fileMenu
        shelfModel: full.shelfModel
        targets: full.targets
        onActionRequested: (action, urls) => full.runAction(action, urls)
        onSendRequested: (backend, targetId, urls) => full.send(backend, targetId, urls)
    }

    BackgroundContextMenu {
        id: backgroundMenu
        shelfModel: full.shelfModel
        targets: full.targets
        onActionRequested: (action, urls) => full.runAction(action, urls)
    }

    Kirigami.PromptDialog {
        id: deleteDialog
        property var urls: []
        title: i18n("Delete permanently?")
        subtitle: urls.length === 1
            ? i18n("“%1” will be deleted. This cannot be undone.", decodeURIComponent(urls[0].toString().split("/").pop()))
            : i18np("1 file will be deleted. This cannot be undone.", "%1 files will be deleted. This cannot be undone.", urls.length)
        standardButtons: QQC2.Dialog.Cancel
        customFooterActions: [
            Kirigami.Action {
                text: i18n("Delete")
                icon.name: "edit-delete"
                onTriggered: {
                    full.fileOps.deletePermanently(deleteDialog.urls);
                    deleteDialog.close();
                }
            }
        ]
        onClosed: grid.forceActiveFocus()
    }

    Kirigami.PromptDialog {
        id: clearDialog
        title: i18n("Clear the shelf?")
        subtitle: i18np("1 item will be moved to the Trash.", "All %1 items will be moved to the Trash.", full.count)
        standardButtons: QQC2.Dialog.Cancel
        customFooterActions: [
            Kirigami.Action {
                text: i18n("Move to Trash")
                icon.name: "user-trash"
                onTriggered: {
                    full.fileOps.trash(full.shelfModel.allUrls, false);
                    clearDialog.close();
                }
            }
        ]
        onClosed: grid.forceActiveFocus()
    }

    // ---- layout -----------------------------------------------------------

    ColumnLayout {
        id: column
        anchors.fill: parent
        spacing: 0

        // Header
        RowLayout {
            Layout.fillWidth: true
            Layout.leftMargin: Kirigami.Units.largeSpacing
            Layout.rightMargin: Kirigami.Units.smallSpacing
            Layout.topMargin: Kirigami.Units.smallSpacing
            spacing: Kirigami.Units.smallSpacing

            Kirigami.Icon {
                source: Plasmoid.icon
                isMask: true
                color: Kirigami.Theme.highlightColor
                implicitWidth: Kirigami.Units.iconSizes.smallMedium
                implicitHeight: implicitWidth
            }
            Kirigami.Heading {
                level: 3
                text: i18n("File Shelf")
            }
            Rectangle {
                implicitWidth: countLabel.implicitWidth + Kirigami.Units.largeSpacing
                implicitHeight: countLabel.implicitHeight + Kirigami.Units.smallSpacing / 2
                radius: height / 2
                color: Qt.alpha(Kirigami.Theme.textColor, 0.1)
                PlasmaComponents.Label {
                    id: countLabel
                    anchors.centerIn: parent
                    text: i18np("1 item", "%1 items", full.count)
                    font: Kirigami.Theme.smallFont
                }
            }
            PlasmaComponents.BusyIndicator {
                visible: full.fileOps.busy
                running: visible
                implicitWidth: Kirigami.Units.iconSizes.smallMedium
                implicitHeight: implicitWidth
            }
            Item { Layout.fillWidth: true }
            PlasmaComponents.ToolButton {
                // Only for a popup of our own: not when shown full-size on the desktop,
                // and not in the system tray, which draws its own heading with a pin.
                visible: (root.compactRepresentationItem?.visible ?? false)
                    && !(Plasmoid.containmentDisplayHints & PlasmaCore.Types.ContainmentDrawsPlasmoidHeading)
                icon.name: "window-pin"
                text: i18n("Keep open")
                display: QQC2.AbstractButton.IconOnly
                checkable: true
                checked: Plasmoid.configuration.pin
                onToggled: Plasmoid.configuration.pin = checked
                PlasmaComponents.ToolTip.text: checked ? i18n("Close when clicking elsewhere") : i18n("Keep open")
                PlasmaComponents.ToolTip.visible: hovered
            }
            PlasmaComponents.ToolButton {
                icon.name: "folder-open"
                text: i18n("Open shelf folder")
                display: QQC2.AbstractButton.IconOnly
                onClicked: full.fileOps.openShelfFolder()
                PlasmaComponents.ToolTip.text: i18n("Open %1", full.shelfModel.folderDisplayPath)
                PlasmaComponents.ToolTip.visible: hovered
            }
        }

        PlasmaComponents.Label {
            Layout.fillWidth: true
            Layout.leftMargin: Kirigami.Units.largeSpacing
            Layout.rightMargin: Kirigami.Units.largeSpacing
            Layout.bottomMargin: Kirigami.Units.smallSpacing
            text: Plasmoid.configuration.pastedTextFormat === 1
                ? i18n("Drop files here, or press Ctrl+V to paste images, files or text (.txt)")
                : i18n("Drop files here, or press Ctrl+V to paste images, files or text (.md)")
            font: Kirigami.Theme.smallFont
            opacity: 0.7
            elide: Text.ElideRight
        }

        PlasmaComponents.Label {
            visible: full.shelfModel.errorString !== ""
            Layout.fillWidth: true
            Layout.margins: Kirigami.Units.smallSpacing
            text: full.shelfModel.errorString
            color: Kirigami.Theme.negativeTextColor
            wrapMode: Text.Wrap
        }

        Kirigami.Separator { Layout.fillWidth: true }

        // Grid area
        Item {
            id: gridArea
            Layout.fillWidth: true
            Layout.fillHeight: true
            Layout.minimumHeight: full.cellHeight + Kirigami.Units.smallSpacing * 2
            // Default size from the content; once resized, Plasma's saved size wins.
            Layout.preferredHeight: full.count === 0
                ? Kirigami.Units.gridUnit * 10
                : Math.min(full.defaultGridHeight, Math.ceil(full.count / 4) * full.cellHeight + Kirigami.Units.smallSpacing * 2)

            PlasmaComponents.ScrollView {
                anchors.fill: parent
                anchors.margins: Kirigami.Units.smallSpacing
                visible: full.count > 0
                PlasmaComponents.ScrollBar.horizontal.policy: PlasmaComponents.ScrollBar.AlwaysOff

                GridView {
                    id: grid
                    clip: true
                    focus: true
                    activeFocusOnTab: true
                    keyNavigationEnabled: false
                    currentIndex: -1
                    cellWidth: Math.floor(full.gridWidth / full.columns)
                    cellHeight: full.cellHeight
                    boundsBehavior: Flickable.StopAtBounds
                    // Flick-scrolling only for touch. With a mouse the Flickable would
                    // steal rubber-band drags; the ScrollView's WheelHandler and the
                    // scrollbar still scroll, like in Kirigami's desktop style.
                    interactive: Kirigami.Settings.hasTransientTouchInput
                    model: full.shelfModel
                    highlightFollowsCurrentItem: true
                    highlight: Rectangle {
                        // Keyboard focus ring for the current item
                        visible: grid.activeFocus
                        color: "transparent"
                        radius: Kirigami.Units.cornerRadius
                        border.width: 1
                        border.color: Qt.alpha(Kirigami.Theme.focusColor, 0.7)
                    }

                    Keys.onPressed: event => {
                        if (full.renamingRow < 0 && full.handleKey(event)) {
                            event.accepted = true;
                        }
                    }

                    // Empty space (below the delegates): click clears the selection,
                    // right-click opens the background menu, drag draws a
                    // Dolphin-style rubber band.
                    MouseArea {
                        id: bandArea
                        // Must live in the content item: under the tiles but above the
                        // Flickable. As a direct child of the GridView with a negative z it
                        // would sit *below* the Flickable, which then grabs every press.
                        // Kept over the visible viewport while scrolling.
                        parent: grid.contentItem
                        x: grid.contentX
                        y: grid.contentY
                        width: grid.width
                        height: grid.height
                        z: -1
                        acceptedButtons: Qt.LeftButton | Qt.RightButton
                        // Keep the Flickable from turning the drag into a scroll.
                        preventStealing: true

                        // Band corners in content coordinates, so it survives scrolling.
                        property point start
                        property point end
                        property bool banding: false
                        property var baseRows: []
                        property real lastX
                        property real lastY

                        function toContent(x, y) {
                            return Qt.point(x + grid.contentX - grid.originX, y + grid.contentY - grid.originY);
                        }

                        function updateSelection() {
                            const x1 = Math.min(start.x, end.x), x2 = Math.max(start.x, end.x);
                            const y1 = Math.min(start.y, end.y), y2 = Math.max(start.y, end.y);
                            const cols = full.columns;
                            const rows = baseRows.slice();
                            for (let i = 0; i < full.count; ++i) {
                                const cx = (i % cols) * grid.cellWidth;
                                const cy = Math.floor(i / cols) * grid.cellHeight;
                                if (cx < x2 && cx + grid.cellWidth > x1 && cy < y2 && cy + grid.cellHeight > y1 && !rows.includes(i)) {
                                    rows.push(i);
                                }
                            }
                            full.shelfModel.setSelectedRows(rows);
                        }

                        onPressed: event => {
                            grid.forceActiveFocus();
                            banding = false;
                            if (event.button === Qt.LeftButton) {
                                start = end = toContent(event.x, event.y);
                                lastX = event.x;
                                lastY = event.y;
                                // Ctrl adds to what is already selected.
                                baseRows = (event.modifiers & Qt.ControlModifier)
                                    ? full.shelfModel.selectedRows() : [];
                            }
                        }
                        onPositionChanged: event => {
                            if (!(event.buttons & Qt.LeftButton)) {
                                return;
                            }
                            lastX = event.x;
                            lastY = event.y;
                            end = toContent(event.x, event.y);
                            if (!banding && Math.abs(end.x - start.x) + Math.abs(end.y - start.y) > Qt.styleHints.startDragDistance) {
                                banding = true;
                            }
                            if (banding) {
                                updateSelection();
                            }
                        }
                        onReleased: {
                            if (banding) {
                                full.anchorRow = -1;
                            }
                        }
                        onClicked: event => {
                            if (banding) {
                                banding = false;
                                return;
                            }
                            if (event.button === Qt.RightButton) {
                                backgroundMenu.show(this, event.x, event.y);
                            } else if (!(event.modifiers & Qt.ControlModifier)) {
                                full.shelfModel.clearSelection();
                            }
                        }
                        onCanceled: banding = false

                        // Scroll while the band is dragged past the top or bottom edge.
                        Timer {
                            interval: 16
                            repeat: true
                            running: bandArea.banding && (bandArea.lastY < 0 || bandArea.lastY > grid.height)
                            onTriggered: {
                                const step = bandArea.lastY < 0 ? Math.max(-20, bandArea.lastY / 2) : Math.min(20, (bandArea.lastY - grid.height) / 2);
                                const maxY = Math.max(grid.originY, grid.originY + grid.contentHeight - grid.height);
                                grid.contentY = Math.max(grid.originY, Math.min(maxY, grid.contentY + step));
                                bandArea.end = bandArea.toContent(bandArea.lastX, bandArea.lastY);
                                bandArea.updateSelection();
                            }
                        }
                    }

                    // The band itself, drawn above the tiles.
                    Rectangle {
                        parent: grid
                        z: 10
                        visible: bandArea.banding
                        readonly property real x1: Math.min(bandArea.start.x, bandArea.end.x) - grid.contentX + grid.originX
                        readonly property real y1: Math.min(bandArea.start.y, bandArea.end.y) - grid.contentY + grid.originY
                        // Clip to the visible viewport.
                        x: Math.max(0, x1)
                        y: Math.max(0, y1)
                        width: Math.min(grid.width, x1 + Math.abs(bandArea.end.x - bandArea.start.x)) - x
                        height: Math.min(grid.height, y1 + Math.abs(bandArea.end.y - bandArea.start.y)) - y
                        color: Qt.alpha(Kirigami.Theme.highlightColor, 0.2)
                        border.width: 1
                        border.color: Kirigami.Theme.highlightColor
                    }

                    delegate: ShelfTile {
                        id: tileDelegate
                        width: grid.cellWidth
                        height: grid.cellHeight
                                        renaming: full.renamingRow === index
                        inputEnabled: !bandArea.banding
                        stemLength: full.shelfModel.stemLength(name)
                        dragUrls: selected ? full.shelfModel.selectedUrls : [url]

                        onClicked: modifiers => full.tileClicked(index, modifiers)
                        onToggleRequested: {
                            grid.currentIndex = index;
                            full.shelfModel.toggleSelected(index);
                            full.anchorRow = index;
                            grid.forceActiveFocus();
                        }
                        onActivated: full.fileOps.open([url])
                        onMenuRequested: (x, y) => {
                            grid.currentIndex = index;
                            // Right-click on an unselected item acts on that item alone.
                            if (!selected) {
                                full.shelfModel.selectOnly(index);
                                full.anchorRow = index;
                            }
                            fileMenu.show(full.shelfModel.selectedUrls, tileDelegate, x, y);
                        }
                        onRenameFinished: (commit, newName) => {
                            full.renamingRow = -1;
                            if (commit) {
                                full.shelfModel.rename(index, newName);
                            }
                            grid.forceActiveFocus();
                        }
                        onDragStarted: full.draggingOut = true
                        onDragFinished: full.draggingOut = false
                    }
                }
            }

            // Empty state: also the keyboard focus target when there is nothing in the grid.
            Rectangle {
                visible: full.count === 0
                anchors.fill: parent
                anchors.margins: Kirigami.Units.largeSpacing
                radius: Kirigami.Units.cornerRadius
                color: "transparent"
                border.width: 1.5
                border.color: Qt.alpha(Kirigami.Theme.textColor, 0.25)

                MouseArea {
                    anchors.fill: parent
                    acceptedButtons: Qt.LeftButton | Qt.RightButton
                    onClicked: event => {
                        grid.forceActiveFocus();
                        if (event.button === Qt.RightButton) {
                            backgroundMenu.show(this, event.x, event.y);
                        }
                    }
                }

                ColumnLayout {
                    anchors.centerIn: parent
                    width: parent.width - Kirigami.Units.gridUnit * 2
                    spacing: Kirigami.Units.smallSpacing
                    Kirigami.Icon {
                        Layout.alignment: Qt.AlignHCenter
                        source: "download"
                        implicitWidth: Kirigami.Units.iconSizes.large
                        implicitHeight: implicitWidth
                        opacity: 0.6
                    }
                    PlasmaComponents.Label {
                        Layout.fillWidth: true
                        horizontalAlignment: Text.AlignHCenter
                        text: i18n("Drop files here")
                        font.weight: Font.DemiBold
                    }
                    PlasmaComponents.Label {
                        Layout.fillWidth: true
                        horizontalAlignment: Text.AlignHCenter
                        wrapMode: Text.Wrap
                        text: i18n("Park files from Dolphin, a browser or a screenshot, then send them on when you're ready.")
                        font: Kirigami.Theme.smallFont
                        opacity: 0.7
                    }
                }
            }

            // Drop overlay
            Rectangle {
                visible: dropArea.hovering
                anchors.fill: parent
                anchors.margins: Kirigami.Units.smallSpacing
                radius: Kirigami.Units.cornerRadius
                color: Qt.alpha(Kirigami.Theme.highlightColor, 0.15)
                border.width: 2
                border.color: Kirigami.Theme.highlightColor
                // QML has no dashed border; a dashed look comes from the inner frame.
                Rectangle {
                    anchors.fill: parent
                    anchors.margins: 4
                    radius: parent.radius
                    color: "transparent"
                    border.width: 1
                    border.color: Qt.alpha(Kirigami.Theme.highlightColor, 0.5)
                }
                PlasmaComponents.Label {
                    anchors.centerIn: parent
                    text: i18n("Release to add to shelf")
                    font.weight: Font.DemiBold
                }
            }
        }

        Kirigami.Separator { Layout.fillWidth: true }

        // Status strip: sending / sent / failed
        ColumnLayout {
            visible: full.targets.sendState !== Shelf.TargetsModel.Idle
            Layout.fillWidth: true
            Layout.margins: Kirigami.Units.largeSpacing
            Layout.bottomMargin: Kirigami.Units.smallSpacing
            spacing: Kirigami.Units.smallSpacing

            
            RowLayout {
                Layout.fillWidth: true
                spacing: Kirigami.Units.largeSpacing
                Kirigami.Icon {
                    visible: full.targets.sendState !== Shelf.TargetsModel.Sending
                    source: full.targets.sendState === Shelf.TargetsModel.Failed ? "dialog-error" : "dialog-ok"
                    implicitWidth: Kirigami.Units.iconSizes.smallMedium
                    implicitHeight: implicitWidth
                }
                ColumnLayout {
                    Layout.fillWidth: true
                    spacing: 0
                    PlasmaComponents.Label {
                        Layout.fillWidth: true
                        text: full.targets.sendText
                        elide: Text.ElideRight
                    }
                    PlasmaComponents.Label {
                        visible: text !== ""
                        Layout.fillWidth: true
                        text: full.targets.sendState === Shelf.TargetsModel.Failed
                            ? i18n("%1 The files are still on your shelf.", full.targets.sendError)
                            : ""
                        wrapMode: Text.Wrap
                        font: Kirigami.Theme.smallFont
                        opacity: 0.7
                    }
                }
                PlasmaComponents.Button {
                    visible: full.targets.sendState === Shelf.TargetsModel.Sent && Plasmoid.configuration.afterSend === 0
                    text: i18n("Remove from shelf")
                    onClicked: {
                        full.fileOps.trash(full.targets.lastSentUrls, false);
                        full.targets.dismissStatus();
                    }
                }
                PlasmaComponents.ToolButton {
                    visible: full.targets.sendState !== Shelf.TargetsModel.Sending
                    icon.name: "window-close"
                    text: i18n("Dismiss")
                    display: QQC2.AbstractButton.IconOnly
                    onClicked: full.targets.dismissStatus()
                }
            }
            PlasmaComponents.ProgressBar {
                // KDE Connect reports real progress in Plasma's notifications;
                // here we only know "busy" until the call or process returns.
                visible: full.targets.sendState === Shelf.TargetsModel.Sending
                Layout.fillWidth: true
                indeterminate: true
            }
            RowLayout {
                visible: full.targets.sendState === Shelf.TargetsModel.Failed
                spacing: Kirigami.Units.smallSpacing
                PlasmaComponents.Button {
                    text: i18n("Retry")
                    icon.name: "view-refresh"
                    onClicked: full.targets.retry()
                }
                PlasmaComponents.Button {
                    text: i18n("Send another way")
                    icon.name: "document-send"
                    onClicked: {
                        full.targets.dismissStatus();
                        full.sheetOpen = true;
                    }
                }
            }
        }

        // Send sheet
        SendSheet {
            visible: full.sheetOpen
            Layout.fillWidth: true
            Layout.bottomMargin: Kirigami.Units.smallSpacing
            targets: full.targets
            scopeText: full.selectedCount > 0 ? full.plural(full.selectedCount) : i18nc("send all <3 files>", "all %1", full.plural(full.count))
            showKdeConnect: Plasmoid.configuration.showKdeConnect
            showTaildrop: Plasmoid.configuration.showTaildrop
            onSendTo: (backend, targetId) => full.send(backend, targetId, full.sendUrls())
            onHideTaildropRequested: Plasmoid.configuration.showTaildrop = false
            onCopyRequested: text => full.clipboard.copyText(text)
        }

        Kirigami.Separator {
            visible: full.sheetOpen
            Layout.fillWidth: true
        }

        // Footer
        RowLayout {
            Layout.fillWidth: true
            Layout.leftMargin: Kirigami.Units.largeSpacing
            Layout.rightMargin: Kirigami.Units.smallSpacing
            Layout.topMargin: Kirigami.Units.smallSpacing
            Layout.bottomMargin: Kirigami.Units.smallSpacing
            spacing: Kirigami.Units.smallSpacing

            PlasmaComponents.Label {
                Layout.fillWidth: true
                text: full.selectedCount > 0
                    ? i18nc("2 of 5 selected", "%1 of %2 selected", full.selectedCount, full.count)
                    : full.count > 0 ? i18n("Right-click for more, F2 to rename") : ""
                font: Kirigami.Theme.smallFont
                opacity: 0.7
                elide: Text.ElideRight
            }
            PlasmaComponents.ToolButton {
                visible: full.selectedCount > 0
                icon.name: "user-trash"
                text: i18n("Move selected to Trash")
                display: QQC2.AbstractButton.IconOnly
                onClicked: full.fileOps.trash(full.shelfModel.selectedUrls, false)
                PlasmaComponents.ToolTip.text: text
                PlasmaComponents.ToolTip.visible: hovered
            }
            PlasmaComponents.Button {
                icon.name: "document-send"
                text: full.selectedCount > 0
                    ? i18np("Send 1 file…", "Send %1 files…", full.selectedCount)
                    : i18n("Send all…")
                enabled: full.count > 0 && full.targets.sendState !== Shelf.TargetsModel.Sending
                checkable: true
                checked: full.sheetOpen
                onToggled: full.sheetOpen = checked
            }
        }
    }

    Toast {
        id: toast
        anchors.horizontalCenter: parent.horizontalCenter
        anchors.bottom: parent.bottom
        anchors.bottomMargin: Kirigami.Units.gridUnit * 3
        z: 10
        onUndoClicked: full.fileOps.undoTrash()
    }

    // Drops anywhere on the popup
    DragDrop.DropArea {
        id: dropArea
        property bool hovering: false
        anchors.fill: parent
        z: 20
        preventStealing: true

        onDragEnter: event => {
            hovering = !full.draggingOut && full.fileOps.canAccept(event.mimeData);
            if (!hovering) {
                event.ignore();
            }
        }
        onDragLeave: hovering = false
        onDrop: event => {
            const wanted = hovering;
            hovering = false;
            if (wanted) {
                root.addDropped(event.mimeData);
                event.accept(Qt.CopyAction);
            }
        }
    }
}
