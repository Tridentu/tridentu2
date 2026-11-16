import QtQuick
import QtQuick.Layouts
import QtQuick.Controls as QQC2
import org.kde.kirigami as Kirigami
import org.kde.plasma.components as PlasmaComponents
import "../lib/org/fileshelf/private" as Shelf

// Target picker shown above the footer: KDE Connect devices, then Taildrop peers.
ColumnLayout {
    id: sheet

    required property Shelf.TargetsModel targets
    required property string scopeText
    property bool showKdeConnect: true
    property bool showTaildrop: true

    signal sendTo(string backend, string targetId)
    signal hideTaildropRequested()
    signal copyRequested(string text)

    spacing: Kirigami.Units.smallSpacing / 2

    readonly property bool busy: targets.sendState === Shelf.TargetsModel.Sending
    readonly property string operatorCommand: "sudo tailscale set --operator=$USER"

    // Refresh when opened and every 30 s while visible.
    onVisibleChanged: if (visible) targets.refresh()
    Timer {
        interval: 30 * 1000
        repeat: true
        running: sheet.visible
        onTriggered: sheet.targets.refresh()
    }

    PlasmaComponents.Label {
        Layout.fillWidth: true
        Layout.leftMargin: Kirigami.Units.largeSpacing
        Layout.topMargin: Kirigami.Units.smallSpacing
        text: i18nc("Send <2 files / all 3 files> to", "Send %1 to", sheet.scopeText)
        font.weight: Font.DemiBold
        opacity: 0.8
    }

    // ---- KDE Connect ------------------------------------------------------
    SectionHeader {
        visible: sheet.showKdeConnect && sheet.targets.kdeConnectState === Shelf.TargetsModel.Ready
        title: i18n("KDE Connect")
        status: sheet.targets.kdeConnectStatus
    }
    Repeater {
        model: sheet.showKdeConnect ? sheet.targets : null
        delegate: TargetRow {
            visible: backend === "kdeconnect"
        }
    }
    PlasmaComponents.Label {
        // Not on the bus: no error, just a short hint.
        visible: sheet.showKdeConnect && sheet.targets.kdeConnectState !== Shelf.TargetsModel.Ready
        Layout.fillWidth: true
        Layout.leftMargin: Kirigami.Units.largeSpacing
        text: i18n("KDE Connect is not running, so its devices are not shown.")
        font: Kirigami.Theme.smallFont
        opacity: 0.7
        wrapMode: Text.Wrap
    }

    // ---- Taildrop ---------------------------------------------------------
    SectionHeader {
        visible: sheet.showTaildrop && sheet.targets.taildropState === Shelf.TargetsModel.Ready
        title: i18n("Taildrop")
        status: sheet.targets.taildropStatus
    }
    Repeater {
        model: sheet.showTaildrop ? sheet.targets : null
        delegate: TargetRow {
            visible: backend === "taildrop"
        }
    }

    // Not installed / needs operator / turned off / not connected
    Rectangle {
        visible: sheet.showTaildrop && sheet.targets.taildropState !== Shelf.TargetsModel.Ready
        Layout.fillWidth: true
        Layout.margins: Kirigami.Units.smallSpacing
        implicitHeight: card.implicitHeight + Kirigami.Units.largeSpacing * 2
        radius: Kirigami.Units.cornerRadius
        color: Qt.alpha(Kirigami.Theme.textColor, 0.05)
        border.width: 1
        border.color: Qt.alpha(Kirigami.Theme.textColor, 0.12)

        ColumnLayout {
            id: card
            anchors.fill: parent
            anchors.margins: Kirigami.Units.largeSpacing
            spacing: Kirigami.Units.smallSpacing

            readonly property int tdState: sheet.targets.taildropState

            PlasmaComponents.Label {
                text: i18n("Taildrop")
                font.weight: Font.DemiBold
                font.capitalization: Font.AllUppercase
                opacity: 0.7
            }
            PlasmaComponents.Label {
                Layout.fillWidth: true
                wrapMode: Text.Wrap
                text: sheet.targets.taildropStatus
            }
            RowLayout {
                visible: card.tdState === Shelf.TargetsModel.NeedsOperator
                Layout.fillWidth: true
                PlasmaComponents.TextField {
                    Layout.fillWidth: true
                    readOnly: true
                    text: sheet.operatorCommand
                    font.family: "monospace"
                }
                PlasmaComponents.ToolButton {
                    icon.name: "edit-copy"
                    text: i18n("Copy")
                    display: QQC2.AbstractButton.IconOnly
                    PlasmaComponents.ToolTip.text: text
                    PlasmaComponents.ToolTip.visible: hovered
                    onClicked: sheet.copyRequested(sheet.operatorCommand)
                }
            }
            RowLayout {
                spacing: Kirigami.Units.largeSpacing
                PlasmaComponents.ToolButton {
                    visible: card.tdState === Shelf.TargetsModel.NotInstalled || card.tdState === Shelf.TargetsModel.Disabled
                    text: card.tdState === Shelf.TargetsModel.Disabled ? i18n("How to turn it on") : i18n("How to set up")
                    icon.name: "help-about"
                    onClicked: Qt.openUrlExternally("https://tailscale.com/kb/1106/taildrop")
                }
                PlasmaComponents.ToolButton {
                    visible: card.tdState !== Shelf.TargetsModel.NotInstalled
                    text: i18n("Check again")
                    icon.name: "view-refresh"
                    onClicked: sheet.targets.refresh()
                }
                PlasmaComponents.ToolButton {
                    text: i18n("Hide this section")
                    icon.name: "view-hidden"
                    onClicked: sheet.hideTaildropRequested()
                }
            }
        }
    }

    PlasmaComponents.Label {
        visible: !sheet.showKdeConnect && !sheet.showTaildrop
        Layout.fillWidth: true
        Layout.margins: Kirigami.Units.largeSpacing
        wrapMode: Text.Wrap
        text: i18n("All send targets are turned off in the settings.")
        opacity: 0.7
    }

    component SectionHeader: RowLayout {
        property string title
        property string status
        Layout.fillWidth: true
        Layout.leftMargin: Kirigami.Units.largeSpacing
        Layout.rightMargin: Kirigami.Units.largeSpacing
        Layout.topMargin: Kirigami.Units.smallSpacing
        PlasmaComponents.Label {
            text: parent.title
            font.pointSize: Kirigami.Theme.smallFont.pointSize
            font.weight: Font.DemiBold
            font.capitalization: Font.AllUppercase
            opacity: 0.7
        }
        Item { Layout.fillWidth: true }
        PlasmaComponents.Label {
            text: parent.status
            font: Kirigami.Theme.smallFont
            opacity: 0.7
        }
    }

    component TargetRow: PlasmaComponents.ItemDelegate {
        id: row
        required property string name
        required property string backend
        required property string targetId
        required property string iconName
        required property string subtitle
        required property bool online
        required property bool canReceive
        required property string fixAction

        Layout.fillWidth: true
        enabled: online && canReceive && !sheet.busy || fixAction !== ""
        onClicked: if (online && canReceive && !sheet.busy) sheet.sendTo(backend, targetId)

        contentItem: RowLayout {
            spacing: Kirigami.Units.largeSpacing
            opacity: row.online && row.canReceive ? 1 : 0.55

            Rectangle {
                implicitWidth: Kirigami.Units.iconSizes.medium + Kirigami.Units.smallSpacing * 2
                implicitHeight: implicitWidth
                radius: Kirigami.Units.cornerRadius
                color: Qt.alpha(Kirigami.Theme.textColor, 0.08)
                Kirigami.Icon {
                    anchors.centerIn: parent
                    width: Kirigami.Units.iconSizes.smallMedium
                    height: width
                    source: row.iconName
                }
            }
            ColumnLayout {
                Layout.fillWidth: true
                spacing: 0
                PlasmaComponents.Label {
                    Layout.fillWidth: true
                    text: row.name
                    elide: Text.ElideRight
                }
                PlasmaComponents.Label {
                    Layout.fillWidth: true
                    text: row.subtitle
                    elide: Text.ElideRight
                    font: Kirigami.Theme.smallFont
                    opacity: 0.7
                }
            }
            PlasmaComponents.ToolButton {
                visible: row.fixAction === "enableShare"
                text: i18nc("enable the KDE Connect share plugin", "Enable")
                onClicked: sheet.targets.runFixAction(row.backend, row.targetId, row.fixAction)
            }
            Rectangle {
                visible: row.fixAction === ""
                implicitWidth: Kirigami.Units.smallSpacing * 2
                implicitHeight: implicitWidth
                radius: width / 2
                color: row.online ? Kirigami.Theme.positiveTextColor : Qt.alpha(Kirigami.Theme.textColor, 0.4)
            }
        }
    }
}
