import QtQuick
import QtQuick.Controls as QQC2
import QtQuick.Dialogs
import QtQuick.Layouts
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM

KCM.SimpleKCM {
    id: page

    property string cfg_shelfPath
    property int cfg_dropMode
    property int cfg_pastedTextFormat
    property int cfg_autoClearDays

    Kirigami.FormLayout {
        RowLayout {
            Kirigami.FormData.label: i18n("Shelf folder:")
            QQC2.TextField {
                id: pathField
                Layout.preferredWidth: Kirigami.Units.gridUnit * 16
                text: page.cfg_shelfPath
                placeholderText: "~/Shelf"
                onTextEdited: page.cfg_shelfPath = text
            }
            QQC2.Button {
                icon.name: "document-open-folder"
                text: i18n("Browse…")
                onClicked: folderDialog.open()
            }
        }

        Item {
            Kirigami.FormData.isSection: true
        }

        QQC2.ButtonGroup { id: dropGroup }
        QQC2.RadioButton {
            Kirigami.FormData.label: i18n("When files are dropped:")
            text: i18n("Copy into the shelf folder")
            QQC2.ButtonGroup.group: dropGroup
            checked: page.cfg_dropMode === 0
            onToggled: if (checked) page.cfg_dropMode = 0
        }
        QQC2.RadioButton {
            text: i18n("Keep a link to the original file")
            QQC2.ButtonGroup.group: dropGroup
            checked: page.cfg_dropMode === 1
            onToggled: if (checked) page.cfg_dropMode = 1
        }
        QQC2.RadioButton {
            text: i18n("Move into the shelf folder")
            QQC2.ButtonGroup.group: dropGroup
            checked: page.cfg_dropMode === 2
            onToggled: if (checked) page.cfg_dropMode = 2
        }

        Item {
            Kirigami.FormData.isSection: true
        }

        QQC2.ButtonGroup { id: textGroup }
        RowLayout {
            Kirigami.FormData.label: i18n("Save pasted text as:")
            spacing: Kirigami.Units.largeSpacing
            QQC2.RadioButton {
                text: i18n("Markdown (.md)")
                QQC2.ButtonGroup.group: textGroup
                checked: page.cfg_pastedTextFormat === 0
                onToggled: if (checked) page.cfg_pastedTextFormat = 0
            }
            QQC2.RadioButton {
                text: i18n("Plain text (.txt)")
                QQC2.ButtonGroup.group: textGroup
                checked: page.cfg_pastedTextFormat === 1
                onToggled: if (checked) page.cfg_pastedTextFormat = 1
            }
        }

        Item {
            Kirigami.FormData.isSection: true
        }

        QQC2.ComboBox {
            id: ageCombo
            Kirigami.FormData.label: i18n("Clear items older than:")
            textRole: "text"
            valueRole: "days"
            model: {
                const options = [
                    { text: i18nc("auto-clear", "Never"), days: 0 },
                    { text: i18np("1 day", "%1 days", 1), days: 1 },
                    { text: i18np("1 day", "%1 days", 7), days: 7 },
                    { text: i18np("1 day", "%1 days", 30), days: 30 },
                ];
                // Keep a hand-edited value selectable.
                if (!options.some(o => o.days === page.cfg_autoClearDays)) {
                    options.push({ text: i18np("1 day", "%1 days", page.cfg_autoClearDays), days: page.cfg_autoClearDays });
                }
                return options;
            }
            Component.onCompleted: currentIndex = indexOfValue(page.cfg_autoClearDays)
            onActivated: page.cfg_autoClearDays = currentValue
        }
        QQC2.Label {
            text: i18n("Old items are moved to the Trash, never deleted.")
            font: Kirigami.Theme.smallFont
            opacity: 0.7
        }
    }

    FolderDialog {
        id: folderDialog
        title: i18n("Choose the shelf folder")
        onAccepted: {
            let path = decodeURIComponent(selectedFolder.toString().replace(/^file:\/\//, ""));
            page.cfg_shelfPath = path;
            pathField.text = path;
        }
    }
}
