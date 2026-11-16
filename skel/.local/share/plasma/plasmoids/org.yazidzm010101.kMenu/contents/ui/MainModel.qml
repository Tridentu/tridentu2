import QtQuick
import org.kde.plasma.plasma5support as Plasma5Support

QtObject {
    id: rootObject
    
    property string manufacturer: "Loading..."
    property string model: "Loading..."
    property string chip: "Loading..."
    property string memory: "Loading..."
    property string kernel: "Loading..."
    property string os: "Loading..."
    property string distroUrl: "https://kde.org"
    property string distroIcon: ""
    property string gpu: "Loading..."
    property bool isGpuIntegrated: false

    property var commands: ({
        "manufacturer": "qdbus-qt6 --system org.freedesktop.hostname1 /org/freedesktop/hostname1 org.freedesktop.hostname1.HardwareVendor",
        "model": "qdbus-qt6 --system org.freedesktop.hostname1 /org/freedesktop/hostname1 org.freedesktop.hostname1.HardwareModel",
        "chip": "lscpu | grep 'Model name' | cut -d ':' -f 2 | xargs",
        "memory": "echo $(( $(ls -d /sys/devices/system/memory/memory* | wc -l) * $(printf '%d' 0x$(cat /sys/devices/system/memory/block_size_bytes)) / 1024 / 1024 / 1024 )) | awk '{print ($1 == 15 ? 16 : $1) \" GB\"}'",
        "kernel": "qdbus-qt6 --system org.freedesktop.hostname1 /org/freedesktop/hostname1 org.freedesktop.hostname1.KernelRelease",
        "os": "qdbus-qt6 --system org.freedesktop.hostname1 /org/freedesktop/hostname1 org.freedesktop.hostname1.OperatingSystemPrettyName",
        "distroIcon": "grep LOGO /etc/os-release | cut -d '=' -f 2 | tr -d '\"' || echo 'distributor-logo'",
        "distroUrl": "grep HOME_URL /etc/os-release | cut -d '\"' -f 2",
        // Mencoba glxinfo dulu untuk nama cantik, fallback ke lspci
        "gpu": "glxinfo -B 2>/dev/null | grep 'Device:' | sed 's/.*Device: //' | sed 's/ (.*//' | xargs || lspci | grep -i 'vga\\|3d' | head -n 1 | cut -d ':' -f 3 | sed 's/.*]//;s/ (rev .*)$//' | xargs"
    })

    property var keys: Object.keys(commands)
    property int currentIndex: 0

    property var executable: Plasma5Support.DataSource {
        id: executable
        engine: "executable"
        connectedSources: []
        onNewData: function(sourceName, data) {
            let stdout = data["stdout"].trim();
            
            for (let key in commands) {
                if (commands[key] === sourceName) {
                    if (key === "gpu") {
                        rootObject.gpu = stdout || "Unknown GPU";
                        // Deteksi lebih luas: Intel, Graphics, atau codename APU AMD (Barcelo, Cezanne, dll)
                        let lowerGpu = stdout.toLowerCase();
                        rootObject.isGpuIntegrated = lowerGpu.includes("intel") || 
                                                     lowerGpu.includes("graphics") || 
                                                     lowerGpu.includes("barcelo") || 
                                                     lowerGpu.includes("cezanne") || 
                                                     lowerGpu.includes("renoir");
                    } else if (key === "chip") {
                        rootObject.chip = stdout.replace(/Model name:\s+/, "") || "Unknown CPU";
                    } else {
                        rootObject[key] = stdout || "N/A";
                    }
                    break;
                }
            }

            disconnectSource(sourceName);
            
            currentIndex++;
            if (currentIndex < keys.length) {
                runNext();
            }
        }
    }

    function runNext() {
        if (currentIndex < keys.length) {
            let key = keys[currentIndex];
            executable.connectSource(commands[key]);
        }
    }

    Component.onCompleted: {
        runNext();
    }
}
