import QtQuick
import QtQuick.Layouts
import QtQuick.Controls as QQC2
import org.kde.kirigami as Kirigami
import org.kde.plasma.components as PlasmaComponents
import org.kde.draganddrop as DragDrop

// One shelf item: thumbnail or icon, name (2 lines), Dolphin-style selection marker.
Item {
    id: tile

    required property int index
    required property string name
    required property url url
    required property string iconName
    required property string thumbnailUrl
    required property bool selected
    required property bool isSymlink
    required property string sizeText
    required property string addedText

    property bool renaming: false
    /// False while a rubber band is being drawn over the grid: the tile's drag
    /// handler would otherwise take the mouse grab from the band.
    property bool inputEnabled: true
    /// URLs carried when this tile is dragged out (the selection, or just this item).
    property var dragUrls: [url]
    property int stemLength: name.length

    signal clicked(int modifiers)
    signal toggleRequested()
    signal activated()
    signal menuRequested(real x, real y)
    signal renameFinished(bool commit, string newName)
    signal dragStarted()
    signal dragFinished()

    readonly property bool hovered: mouse.containsMouse || marker.hovered

    Rectangle {
        anchors.fill: parent
        anchors.margins: Kirigami.Units.smallSpacing / 2
        radius: Kirigami.Units.cornerRadius
        color: tile.selected
            ? Qt.alpha(Kirigami.Theme.highlightColor, 0.25)
            : tile.hovered ? Qt.alpha(Kirigami.Theme.highlightColor, 0.08) : "transparent"
        border.width: tile.selected || tile.hovered ? 1 : 0
        border.color: tile.selected ? Kirigami.Theme.highlightColor : Qt.alpha(Kirigami.Theme.textColor, 0.25)
    }

    DragDrop.DragArea {
        id: dragArea
        anchors.fill: parent
        enabled: !tile.renaming
        // DragArea's "enabled" only switches dragging off, it still takes the
        // mouse grab. Hiding it (it only holds the invisible MouseArea) does not.
        visible: tile.inputEnabled
        // Never Move: dragging out must not take the file off the shelf.
        supportedActions: Qt.CopyAction | Qt.LinkAction
        defaultAction: Qt.CopyAction
        delegate: iconBox
        mimeData.urls: tile.dragUrls.map(u => u.toString())
        onDragStarted: tile.dragStarted()
        onDrop: tile.dragFinished()

        MouseArea {
            id: mouse
            enabled: tile.inputEnabled
            anchors.fill: parent
            hoverEnabled: true
            acceptedButtons: Qt.LeftButton | Qt.RightButton
            onClicked: event => {
                if (event.button === Qt.RightButton) {
                    tile.menuRequested(event.x, event.y);
                } else {
                    tile.clicked(event.modifiers);
                }
            }
            onDoubleClicked: event => {
                if (event.button === Qt.LeftButton && event.modifiers === Qt.NoModifier) {
                    tile.activated();
                }
            }

            PlasmaComponents.ToolTip.text: tile.sizeText ? i18nc("name\nsize · added", "%1\n%2 · added %3", tile.name, tile.sizeText, tile.addedText)
                                                          : i18nc("name\nadded", "%1\nadded %2", tile.name, tile.addedText)
            PlasmaComponents.ToolTip.visible: containsMouse && !tile.renaming && !pressed
            PlasmaComponents.ToolTip.delay: Kirigami.Units.toolTipDelay
        }
    }

    ColumnLayout {
        anchors.fill: parent
        anchors.topMargin: Kirigami.Units.smallSpacing * 2
        anchors.leftMargin: Kirigami.Units.smallSpacing
        anchors.rightMargin: Kirigami.Units.smallSpacing
        anchors.bottomMargin: Kirigami.Units.smallSpacing
        spacing: Kirigami.Units.smallSpacing

        Item {
            id: iconBox
            Layout.alignment: Qt.AlignHCenter
            implicitWidth: Kirigami.Units.iconSizes.huge
            implicitHeight: Kirigami.Units.iconSizes.huge

            Image {
                id: thumb
                anchors.centerIn: parent
                width: parent.width
                height: parent.height
                source: tile.thumbnailUrl
                sourceSize: Qt.size(Kirigami.Units.iconSizes.enormous, Kirigami.Units.iconSizes.enormous)
                fillMode: Image.PreserveAspectFit
                asynchronous: true
                cache: true
                visible: status === Image.Ready
            }
            Kirigami.Icon {
                anchors.fill: parent
                source: tile.iconName
                visible: thumb.status !== Image.Ready
            }
            Kirigami.Icon {
                visible: tile.isSymlink
                anchors.right: parent.right
                anchors.bottom: parent.bottom
                width: Kirigami.Units.iconSizes.small
                height: width
                source: "emblem-symbolic-link"
            }
        }

        PlasmaComponents.Label {
            visible: !tile.renaming
            Layout.fillWidth: true
            Layout.fillHeight: true
            horizontalAlignment: Text.AlignHCenter
            verticalAlignment: Text.AlignTop
            text: tile.name
            wrapMode: Text.WrapAnywhere
            maximumLineCount: 2
            elide: Text.ElideRight
            font: Kirigami.Theme.smallFont
            textFormat: Text.PlainText
        }

        Loader {
            active: tile.renaming
            visible: active
            Layout.fillWidth: true
            sourceComponent: PlasmaComponents.TextField {
                id: field
                property bool done: false
                text: tile.name
                horizontalAlignment: TextInput.AlignHCenter
                font: Kirigami.Theme.smallFont
                Component.onCompleted: {
                    forceActiveFocus();
                    // Preselect the name without its extension, like Dolphin.
                    select(0, tile.stemLength);
                }
                function finish(commit) {
                    if (done) {
                        return;
                    }
                    done = true;
                    tile.renameFinished(commit, text);
                }
                Keys.onReturnPressed: finish(true)
                Keys.onEnterPressed: finish(true)
                Keys.onEscapePressed: event => {
                    event.accepted = true;
                    finish(false);
                }
                onActiveFocusChanged: if (!activeFocus) finish(true)
            }
        }
    }

    // Selection marker: "+" when unselected, check when selected.
    QQC2.AbstractButton {
        id: marker
        enabled: tile.inputEnabled
        visible: tile.selected || tile.hovered
        anchors.left: parent.left
        anchors.top: parent.top
        anchors.margins: Kirigami.Units.smallSpacing
        width: Kirigami.Units.iconSizes.small + Kirigami.Units.smallSpacing
        height: width
        padding: Math.round(width * 0.22)
        hoverEnabled: true
        Accessible.name: tile.selected ? i18n("Deselect %1", tile.name) : i18n("Select %1", tile.name)
        onClicked: tile.toggleRequested()

        background: Rectangle {
            radius: width / 2
            color: tile.selected ? Kirigami.Theme.highlightColor : Qt.alpha(Kirigami.Theme.backgroundColor, 0.85)
            border.width: 1.5
            border.color: tile.selected ? Kirigami.Theme.highlightColor : Qt.alpha(Kirigami.Theme.textColor, 0.6)
        }
        contentItem: Kirigami.Icon {
            source: tile.selected ? "checkmark" : "list-add"
            color: tile.selected ? Kirigami.Theme.highlightedTextColor : Kirigami.Theme.textColor
            isMask: true
        }
    }
}
