import QtQuick
import QtQuick.Controls as QQC2
import QtQuick.Layouts
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM
import "../lib/org/fileshelf/private" as Shelf

KCM.SimpleKCM {
    id: page

    property bool cfg_showKdeConnect
    property bool cfg_showTaildrop
    property bool cfg_hideOfflineTargets
    property int cfg_afterSend
    property bool cfg_mergeDevices // v2, no UI yet

    // Only used to show what was detected.
    Shelf.TargetsModel {
        id: probe
    }

    Kirigami.FormLayout {
        QQC2.CheckBox {
            Kirigami.FormData.label: i18n("Send targets:")
            text: i18n("KDE Connect devices with the Share plugin")
            checked: page.cfg_showKdeConnect
            onToggled: page.cfg_showKdeConnect = checked
        }
        QQC2.Label {
            Layout.leftMargin: Kirigami.Units.gridUnit * 1.5
            text: probe.kdeConnectStatus
            font: Kirigami.Theme.smallFont
            opacity: 0.7
        }
        QQC2.CheckBox {
            text: i18n("Taildrop peers (when Tailscale is installed)")
            checked: page.cfg_showTaildrop
            onToggled: page.cfg_showTaildrop = checked
        }
        QQC2.Label {
            Layout.leftMargin: Kirigami.Units.gridUnit * 1.5
            Layout.maximumWidth: Kirigami.Units.gridUnit * 20
            wrapMode: Text.Wrap
            text: probe.taildropStatus
            font: Kirigami.Theme.smallFont
            opacity: 0.7
        }

        Item {
            Kirigami.FormData.isSection: true
        }

        QQC2.CheckBox {
            Kirigami.FormData.label: i18n("Device list:")
            text: i18n("Hide offline devices")
            checked: page.cfg_hideOfflineTargets
            onToggled: page.cfg_hideOfflineTargets = checked
        }

        Item {
            Kirigami.FormData.isSection: true
        }

        QQC2.ButtonGroup { id: afterGroup }
        QQC2.RadioButton {
            Kirigami.FormData.label: i18n("After sending:")
            text: i18n("Keep files on the shelf")
            QQC2.ButtonGroup.group: afterGroup
            checked: page.cfg_afterSend === 0
            onToggled: if (checked) page.cfg_afterSend = 0
        }
        QQC2.RadioButton {
            text: i18n("Remove sent files from the shelf")
            QQC2.ButtonGroup.group: afterGroup
            checked: page.cfg_afterSend === 1
            onToggled: if (checked) page.cfg_afterSend = 1
        }
    }
}
