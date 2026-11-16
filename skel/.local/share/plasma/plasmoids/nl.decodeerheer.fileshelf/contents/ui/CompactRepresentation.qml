import QtQuick
import org.kde.plasma.plasmoid
import org.kde.kirigami as Kirigami
import org.kde.draganddrop as DragDrop

MouseArea {
    id: compact

    property bool wasExpanded: false
    readonly property int count: root.shelfModel.count

    hoverEnabled: true
    acceptedButtons: Qt.LeftButton | Qt.MiddleButton
    onPressed: wasExpanded = root.expanded
    onClicked: mouse => {
        if (mouse.button === Qt.MiddleButton) {
            root.fileOps.openShelfFolder();
        } else {
            root.expanded = !wasExpanded;
        }
    }

    Kirigami.Icon {
        id: icon
        anchors.fill: parent
        source: Plasmoid.icon
        // Monochrome line icon, tinted like the other panel icons.
        isMask: true
        color: Kirigami.Theme.textColor
        active: compact.containsMouse || dropArea.hovering
    }

    // Count badge
    Rectangle {
        visible: compact.count > 0
        anchors.right: parent.right
        anchors.top: parent.top
        height: Math.max(Kirigami.Units.iconSizes.small * 0.8, badgeLabel.implicitHeight)
        width: Math.max(height, badgeLabel.implicitWidth + Kirigami.Units.smallSpacing * 2)
        radius: height / 2
        color: Kirigami.Theme.highlightColor

        Text {
            id: badgeLabel
            anchors.centerIn: parent
            text: compact.count > 99 ? "99+" : compact.count
            color: Kirigami.Theme.highlightedTextColor
            font.pixelSize: Math.max(8, compact.height * 0.3)
            font.bold: true
        }
    }

    // Drop highlight
    Rectangle {
        anchors.fill: parent
        radius: Kirigami.Units.cornerRadius
        color: Kirigami.Theme.highlightColor
        opacity: dropArea.hovering ? 0.35 : 0
    }

    // Short flash after a drop so the user sees it landed.
    Rectangle {
        id: flashRect
        anchors.fill: parent
        radius: Kirigami.Units.cornerRadius
        color: Kirigami.Theme.highlightColor
        opacity: 0
        NumberAnimation {
            id: flash
            target: flashRect
            property: "opacity"
            from: 0.6
            to: 0
            duration: Kirigami.Units.longDuration * 3
        }
    }

    DragDrop.DropArea {
        id: dropArea
        property bool hovering: false
        anchors.fill: parent
        preventStealing: true

        onDragEnter: event => {
            hovering = root.fileOps.canAccept(event.mimeData);
            if (!hovering) {
                event.ignore();
            }
        }
        onDragLeave: hovering = false
        onDrop: event => {
            hovering = false;
            if (root.fileOps.canAccept(event.mimeData)) {
                root.addDropped(event.mimeData);
                event.accept(Qt.CopyAction);
                flash.restart();
            }
        }
    }
}
