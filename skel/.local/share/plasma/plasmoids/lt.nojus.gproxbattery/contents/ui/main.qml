import QtQuick
import QtQuick.Layouts
import org.kde.plasma.plasmoid
import org.kde.plasma.components as PlasmaComponents
import org.kde.kirigami as Kirigami
import org.kde.plasma.plasma5support as Plasma5Support

PlasmoidItem {
    id: root

    property string output: "Loading..."
    property string chargingStatus: ""
    property string deviceName: "Headset"
    property string connectionType: "Disconnected"
    property bool headsetControlInstalled: false

function updateBattery() {
executable.exec("bash " + Qt.resolvedUrl("../scripts/headset_status.sh").toString().replace("file://", ""))
}

Component.onCompleted: {
    updateBattery()
}

Timer {
    id: batteryUpdateTimer
    interval: 3000
    running: true
    repeat: true

    onTriggered: {
        updateBattery()
    }
}
Timer {
    id: installRefreshTimer
    interval: 5000
    repeat: false

    onTriggered: {
        updateBattery()
    }
}

preferredRepresentation: compactRepresentation

compactRepresentation: Item {

    implicitWidth: Kirigami.Units.iconSizes.medium
    implicitHeight: Kirigami.Units.iconSizes.medium

    Kirigami.Icon {
        anchors.fill: parent
        source: "audio-headset"
    }

MouseArea {
    anchors.fill: parent

    onClicked: {
        root.expanded = !root.expanded
    }
}
}
fullRepresentation: Item {

    implicitWidth: 180
    implicitHeight: content.implicitHeight + 24
    Layout.minimumWidth: 180
    Layout.maximumWidth: 180
Layout.minimumHeight: implicitHeight
Layout.maximumHeight: implicitHeight

Rectangle {

  anchors.centerIn: parent

    width: 170
height: content.implicitHeight + 16
    radius: 10

    border.width: 1
border.color: Kirigami.Theme.highlightColor
    color: "transparent"
     Column {

id: content
            anchors.centerIn: parent
            spacing: Kirigami.Units.smallSpacing

            PlasmaComponents.Label {
                anchors.horizontalCenter: parent.horizontalCenter
                text: root.deviceName
                font.bold: true
            }

            Rectangle {
                width: parent.width * 0.9
                height: 1
color: Kirigami.Theme.highlightColor
                anchors.horizontalCenter: parent.horizontalCenter
            }

            PlasmaComponents.Label {

anchors.horizontalCenter: parent.horizontalCenter
    visible: root.output !== "N/A"
    text: "Battery: " + root.output
color: {
        let value = parseInt(root.output)

        if (value > 50)
            return "lightgreen"
        else if (value > 20)
            return "orange"
        else
            return "red"
    }
}

PlasmaComponents.Label {
    anchors.horizontalCenter: parent.horizontalCenter

text: "Status: " +
      (root.chargingStatus === "CONNECTED" ? "Connected" :
       root.chargingStatus === "CHARGING" ? "Charging" :
       "Offline")

color: {
    if (root.chargingStatus === "CONNECTED")
        return "lightgreen"
    else if (root.chargingStatus === "CHARGING")
        return "lightskyblue"
    else if (root.chargingStatus === "OFFLINE")
        return "orange"
    else
        return Kirigami.Theme.textColor
}
}

PlasmaComponents.Label {
    anchors.horizontalCenter: parent.horizontalCenter
    text: "Connection: " + root.connectionType
}

Rectangle {
    width: parent.width - 20
    height: 1
    color: Kirigami.Theme.highlightColor
    anchors.horizontalCenter: parent.horizontalCenter
}
PlasmaComponents.Button {
    anchors.horizontalCenter: parent.horizontalCenter
    visible: !root.headsetControlInstalled
    text: "Install headsetcontrol"
onClicked: {
    executable.exec(
        "bash " +
        Qt.resolvedUrl("../scripts/install_headsetcontrol.sh")
            .toString()
            .replace("file://", "")
    )
    installRefreshTimer.restart()
}
}

          }
    }
}

Plasma5Support.DataSource {
    id: executable
    engine: "executable"
    connectedSources: []

onNewData: function(source, data) {
    executable.disconnectSource(source)

    if (source.indexOf("install_headsetcontrol.sh") !== -1) {
        updateBattery()
        return
    }
 console.log(data.stdout)

const lines = data.stdout.trim().split("\n")
let values = {}

for (let line of lines) {
    const idx = line.indexOf("=")
    if (idx !== -1) {
        values[line.substring(0, idx)] = line.substring(idx + 1)
    }
}
if (values.BATTERY) {
    root.output = values.BATTERY + "%"
} else {
    root.output = "N/A"
}
if (values.STATE) {
    root.chargingStatus = values.STATE
} else {
    root.chargingStatus = ""
}
if (values.DEVICE) {
    root.deviceName = values.DEVICE
} else {
    root.deviceName = "No headset connected"
}
if (values.CONNECTION) {
    root.connectionType = values.CONNECTION
} else {
    root.connectionType = "Disconnected"
}
if (values.HEADSETCONTROL === "YES") {
    root.headsetControlInstalled = true
} else {
    root.headsetControlInstalled = false
}
}
function exec(cmd) {
    executable.connectSource(cmd)

}
}
}

