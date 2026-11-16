import QtQuick
import org.kde.plasma.plasmoid
import org.kde.plasma.core as PlasmaCore
import org.kde.kirigami as Kirigami
import "../lib/org/fileshelf/private" as Shelf

PlasmoidItem {
    id: root

    readonly property alias shelfModel: shelfModel
    readonly property alias fileOps: fileOps
    readonly property alias clipboard: clipboard
    readonly property alias targets: targets

    /// Toasts are shown by the popup; anything raised while it is closed is dropped.
    signal toastRequested(string text, bool undoable)

    /// @p mimeData: a drop event's mime data (file URLs or an Ark selection).
    function addDropped(mimeData) {
        if (shelfModel.ensureFolder()) {
            fileOps.addDropped(mimeData, Plasmoid.configuration.dropMode);
        }
    }

    function paste() {
        if (shelfModel.ensureFolder()) {
            clipboard.paste(Plasmoid.configuration.pastedTextFormat);
        }
    }

    Plasmoid.icon: Qt.resolvedUrl("../icons/fileshelf.svg")
    Plasmoid.status: PlasmaCore.Types.ActiveStatus

    toolTipMainText: i18n("File Shelf")
    toolTipSubText: shelfModel.count === 0
        ? i18n("Drop files here, or open and press Ctrl+V")
        : i18np("1 item on the shelf", "%1 items on the shelf", shelfModel.count)

    // Icon in panels, the full shelf when placed on the desktop with enough room.
    switchWidth: Kirigami.Units.gridUnit * 20
    switchHeight: Kirigami.Units.gridUnit * 14
    // Pinned: the popup stays open when you click elsewhere, e.g. to drag files in.
    hideOnWindowDeactivate: !Plasmoid.configuration.pin
    compactRepresentation: CompactRepresentation {}
    fullRepresentation: FullRepresentation {}

    Plasmoid.contextualActions: [
        PlasmaCore.Action {
            text: i18n("Open Shelf Folder")
            icon.name: "folder-open"
            onTriggered: fileOps.openShelfFolder()
        },
        PlasmaCore.Action {
            text: i18n("Paste")
            icon.name: "edit-paste"
            onTriggered: root.paste()
        }
    ]

    Shelf.ShelfModel {
        id: shelfModel
        shelfPath: Plasmoid.configuration.shelfPath
        autoClearDays: Plasmoid.configuration.autoClearDays
        onAutoCleared: count => root.toastRequested(i18np("Moved 1 old item to Trash", "Moved %1 old items to Trash", count), false)
        onRenameFailed: message => root.toastRequested(message, false)
    }

    Shelf.FileOps {
        id: fileOps
        folder: shelfModel.folderUrl
        onMessage: (text, undoable) => root.toastRequested(text, undoable)
        onError: text => root.toastRequested(text, false)
    }

    Shelf.ClipboardHelper {
        id: clipboard
        fileOps: fileOps
        onMessage: (text, undoable) => root.toastRequested(text, undoable)
        onError: text => root.toastRequested(text, false)
    }

    Shelf.TargetsModel {
        id: targets
        showKdeConnect: Plasmoid.configuration.showKdeConnect
        showTaildrop: Plasmoid.configuration.showTaildrop
        hideOffline: Plasmoid.configuration.hideOfflineTargets
        onSent: urls => {
            if (Plasmoid.configuration.afterSend === 1) {
                fileOps.trash(urls, false);
            }
        }
    }
}
