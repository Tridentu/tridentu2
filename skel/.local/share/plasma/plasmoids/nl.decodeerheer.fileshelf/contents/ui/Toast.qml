import QtQuick
import QtQuick.Layouts
import org.kde.kirigami as Kirigami
import org.kde.plasma.components as PlasmaComponents

// Short confirmation with optional Undo; hides itself after about 4 s.
Rectangle {
    id: toast

    property bool undoable: false
    property alias text: label.text

    signal undoClicked()

    function show(message, canUndo) {
        text = message;
        undoable = canUndo;
        visible = true;
        hideTimer.restart();
    }

    visible: false
    implicitWidth: Math.min(row.implicitWidth + Kirigami.Units.largeSpacing * 2, parent ? parent.width - Kirigami.Units.largeSpacing * 2 : 400)
    implicitHeight: row.implicitHeight + Kirigami.Units.smallSpacing * 2
    radius: Kirigami.Units.cornerRadius

    Kirigami.Theme.colorSet: Kirigami.Theme.Tooltip
    Kirigami.Theme.inherit: false
    color: Kirigami.Theme.backgroundColor
    border.width: 1
    border.color: Qt.alpha(Kirigami.Theme.textColor, 0.2)

    HoverHandler {
        // Don't vanish while the pointer is on it (e.g. reaching for Undo).
        onHoveredChanged: hovered ? hideTimer.stop() : hideTimer.restart()
    }

    Timer {
        id: hideTimer
        interval: 4000
        onTriggered: toast.visible = false
    }

    RowLayout {
        id: row
        anchors.fill: parent
        anchors.leftMargin: Kirigami.Units.largeSpacing
        anchors.rightMargin: Kirigami.Units.smallSpacing
        spacing: Kirigami.Units.largeSpacing

        PlasmaComponents.Label {
            id: label
            Layout.fillWidth: true
            elide: Text.ElideRight
            color: Kirigami.Theme.textColor
        }
        PlasmaComponents.Button {
            visible: toast.undoable
            text: i18n("Undo")
            icon.name: "edit-undo"
            onClicked: {
                toast.visible = false;
                toast.undoClicked();
            }
        }
        Item {
            visible: !toast.undoable
            implicitHeight: Kirigami.Units.gridUnit * 1.5
            implicitWidth: Kirigami.Units.smallSpacing
        }
    }
}
