import QtQuick
import QtQuick.Controls
import QtQuick.Layouts
import org.kde.plasma.core as PlasmaCore
import org.kde.plasma.plasma5support as Plasma5Support
import org.kde.plasma.components as PlasmaComponents3
import org.kde.kirigami as Kirigami
import org.kde.kcmutils as KCM

PlasmaCore.Dialog {
    id: root
    visible: false
    location: PlasmaCore.Types.Floating
    type: PlasmaCore.Dialog.Dialog
    backgroundHints: PlasmaCore.Types.StandardBackground
    hideOnWindowDeactivate: true
    
    width: 300
    height: mainWrapper.implicitHeight + 20

    // Center the dialog on the screen
    x: (Screen.desktopAvailableWidth - width) / 2
    y: (Screen.desktopAvailableHeight - height) / 2

    mainItem: Item {
        id: mainWrapper
        implicitWidth: 300
        implicitHeight: mainLayout.implicitHeight + 40

        MainModel {
            id: sysInfo
        }

        PlasmaComponents3.ToolButton {
            id: closeBtn
            width: 32
            height: 32
            anchors.top: parent.top
            anchors.left: parent.left
            anchors.topMargin: -8
            anchors.leftMargin: -8
            z: 100
            
            contentItem: Kirigami.Icon {
                source: "window-close"
                color: Kirigami.Theme.negativeTextColor
            }
            
            onClicked: root.visible = false
        }

        ColumnLayout {
            id: mainLayout
            anchors.top: parent.top
            anchors.topMargin: 20
            anchors.left: parent.left
            anchors.right: parent.right
            spacing: 12

            // Container untuk Icon PC + Logo Distro
            Item {
                Layout.preferredWidth: 160
                Layout.preferredHeight: 120
                Layout.alignment: Qt.AlignHCenter
                Layout.bottomMargin: 20
                Layout.topMargin: 40
                
                // Frame Laptop (about-pc.svg)
                Image {
                    source: "assets/about-pc.svg"
                    anchors.fill: parent
                    fillMode: Image.PreserveAspectFit
                    asynchronous: true
                }
                
                // Logo Distro di tengah layar laptop
                Kirigami.Icon {
                    source: sysInfo.distroIcon
                    width: 48
                    height: 48
                    anchors.horizontalCenter: parent.horizontalCenter
                    anchors.verticalCenter: parent.verticalCenter
                    anchors.verticalCenterOffset: -8 
                }
            }

            Column {
                Layout.alignment: Qt.AlignHCenter
                Layout.fillWidth: true
                Layout.leftMargin: 24
                Layout.rightMargin: 24
                Layout.bottomMargin: 2
                spacing: 0
                
                TextEdit {
                    text: sysInfo.manufacturer
                    font.pixelSize: 20
                    font.bold: true
                    color: Kirigami.Theme.textColor
                    width: parent.width
                    horizontalAlignment: Text.AlignHCenter
                    wrapMode: Text.Wrap
                    readOnly: true
                    selectByMouse: true
                    selectionColor: Kirigami.Theme.highlightColor
                    selectedTextColor: Kirigami.Theme.highlightedTextColor
                    cursorVisible: false
                }
                TextEdit {
                    text: sysInfo.model
                    font.pixelSize: 11
                    color: Qt.rgba(Kirigami.Theme.textColor.r, Kirigami.Theme.textColor.g, Kirigami.Theme.textColor.b, 0.5)
                    width: parent.width
                    horizontalAlignment: Text.AlignHCenter
                    wrapMode: Text.NoWrap
                    readOnly: true
                    selectByMouse: true
                    selectionColor: Kirigami.Theme.highlightColor
                    selectedTextColor: Kirigami.Theme.highlightedTextColor
                    cursorVisible: false
                }
            }

            // Grid Informasi (50/50 Split)
            Column {
                Layout.fillWidth: true
                Layout.leftMargin: 24
                Layout.rightMargin: 24
                spacing: 4

                component InfoRow : RowLayout {
                    id: rowComp
                    property string label: ""
                    property string value: ""
                    property bool showBadge: false
                    width: parent.width
                    spacing: 12 // Jarak antar label dan value
                    
                    Text {
                        // Takes 50% minus spacing
                        Layout.preferredWidth: (parent.width / 2) - parent.spacing
                        Layout.alignment: Qt.AlignTop
                        text: rowComp.label
                        font.pixelSize: 11
                        font.bold: true
                        color: Kirigami.Theme.textColor
                        horizontalAlignment: Text.AlignRight
                    }
                    
                    Flow {
                        // Takes full 50%
                        Layout.preferredWidth: parent.width / 2
                        spacing: 4
                        
                        Repeater {
                            model: rowComp.value.split(" ")
                            Text {
                                text: modelData
                                font.pixelSize: 11
                                color: Qt.rgba(Kirigami.Theme.textColor.r, Kirigami.Theme.textColor.g, Kirigami.Theme.textColor.b, 0.7)
                            }
                        }

                        Rectangle {
                            visible: rowComp.showBadge
                            width: badgeText.contentWidth + 10
                            height: 14
                            radius: 7
                            color: Qt.rgba(0.2, 0.4, 0.8, 0.3)
                            border.color: Qt.rgba(0.2, 0.4, 0.8, 0.5)
                            y: 1
                            
                            Text {
                                id: badgeText
                                anchors.centerIn: parent
                                text: "integrated"
                                font.pixelSize: 8
                                font.bold: true
                                color: "#4dabf7"
                            }
                        }
                    }
                }

                InfoRow { label: "Chip"; value: sysInfo.chip }
                InfoRow { label: "Graphics"; value: sysInfo.gpu; showBadge: sysInfo.isGpuIntegrated }
                InfoRow { label: "Memory"; value: sysInfo.memory }
                InfoRow { label: "Kernel"; value: sysInfo.kernel }
                InfoRow { label: "OS"; value: sysInfo.os }
            }

            // Tombol & Footer
            Button {
                id: moreInfoBtn
                Layout.alignment: Qt.AlignHCenter
                Layout.topMargin: 8
                leftPadding: 25
                rightPadding: 25
                text: "More Info..."
                onClicked: {
                    KCM.KCMLauncher.openSystemSettings("kcm_about-distro");
                    root.visible = false;
                }
            }

            Column {
                Layout.alignment: Qt.AlignHCenter
                Layout.topMargin: 8
                Layout.bottomMargin: 8
                spacing: 1
                
                Text {
                    text: sysInfo.distroUrl
                    font.pixelSize: 12
                    font.underline: true
                    color: Kirigami.Theme.linkColor
                    opacity: 0.8
                    anchors.horizontalCenter: parent.horizontalCenter
                    
                    MouseArea {
                        anchors.fill: parent
                        cursorShape: Qt.PointingHandCursor
                        onClicked: Qt.openUrlExternally(sysInfo.distroUrl)
                    }
                }
                
                Text {
                    text: "All Rights Reserved."
                    font.pixelSize: 12
                    color: Qt.rgba(Kirigami.Theme.textColor.r, Kirigami.Theme.textColor.g, Kirigami.Theme.textColor.b, 0.3)
                    anchors.horizontalCenter: parent.horizontalCenter
                }
            }
        }
    }
}
