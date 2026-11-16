import QtQuick
import org.kde.plasma.configuration

ConfigModel {
    ConfigCategory {
        name: i18nc("@title config page", "General")
        icon: "folder-temp"
        source: "ConfigGeneral.qml"
    }
    ConfigCategory {
        name: i18nc("@title config page", "Sharing")
        icon: "document-share"
        source: "ConfigSharing.qml"
    }
}
