// ~/.local/share/kwin/scripts/customscreenedgeactions/contents/code/main.js
// v21.2 - live reconfiguration (system edges), lazy auto-reconfigure for script settings, debug toggle

let DEBUG_LOGGING = readConfig("debugLogging", false, "Script-customscreenedgeactions");

function log(msg) {
    if (DEBUG_LOGGING) {
        print("js: customscreenedge: " + msg);
    }
}

log("v21.2 loaded (debugLogging=" + DEBUG_LOGGING + ")");

// --- edge mapping (confirmed 0–7 mapping)
const EDGE_MAP = {
    0: { name: "TopEdge", compKey: "topComponent", actKey: "topAction" },
    1: { name: "TopRightCorner", compKey: "topRightComponent", actKey: "topRightAction" },
    2: { name: "RightEdge", compKey: "rightComponent", actKey: "rightAction" },
    3: { name: "BottomRightCorner", compKey: "bottomRightComponent", actKey: "bottomRightAction" },
    4: { name: "BottomEdge", compKey: "bottomComponent", actKey: "bottomAction" },
    5: { name: "BottomLeftCorner", compKey: "bottomLeftComponent", actKey: "bottomLeftAction" },
    6: { name: "LeftEdge", compKey: "leftComponent", actKey: "leftAction" },
    7: { name: "TopLeftCorner", compKey: "topLeftComponent", actKey: "topLeftAction" }
};

// --- helper to read config from the group
function getConfig(key) {
    return readConfig(key, "", "Script-customscreenedgeactions");
}

// --- Track registered edges
let registeredEdges = new Set();

function unregisterScreenEdges() {
    registeredEdges.forEach(id => {
        unregisterScreenEdge(id);
        log(`🔻 Unregistered edge id=${id}`);
    });
    registeredEdges.clear();
}

// --- Lazy auto-reconfigure throttle
let lastAutoReconfigTs = 0;
const RECONFIG_THROTTLE_MS = 3000; // 3 seconds

function maybeAutoReconfigure(reason) {
    const now = Date.now();
    if (now - lastAutoReconfigTs > RECONFIG_THROTTLE_MS) {
        lastAutoReconfigTs = now;
        log(`♻️ Auto-reconfigure triggered (reason=${reason})`);
        callDBus("org.kde.KWin", "/KWin", "org.kde.KWin", "reconfigure");
    } else {
        log(`⏳ Auto-reconfigure suppressed (throttle active, reason=${reason})`);
    }
}

// --- Register edges from current config
function registerEdges(edgesRaw, cfg) {
    if (!edgesRaw || edgesRaw.trim() === "") {
        log("⚠️ No edges assigned to this script.");
        return;
    }

    const edges = edgesRaw.split(",")
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n));

    log("Detected assigned edges: " + edges.join(", "));

    edges.forEach(id => {
        if (id === 9) {
            log("ℹ️ Skipping disabled edge id=9");
            return;
        }

        const info = EDGE_MAP[id];
        if (!info) {
            log("⚠️ Unknown edge id=" + id);
            return;
        }

        const comp = cfg[info.compKey];
        const act  = cfg[info.actKey];

        if (!comp || !act) {
            log(`⚠️ ${info.name} (id=${id}) has no action set.`);
            return;
        }

        const ok = registerScreenEdge(id, () => {
            log(`✅ Triggered ${info.name} → invoking ${comp}.${act}`);
            invokeGlobalShortcut(comp, act);

            // Lazy reconfigure: ensure we pick up script KCM changes after Apply
            maybeAutoReconfigure(info.name);
        });

        if (ok) {
            registeredEdges.add(id);
            log(`🟢 Registered ${info.name} (id=${id}) for ${comp}.${act}`);
        } else {
            log(`❌ Failed to register ${info.name} (id=${id})`);
        }
    });
}

// --- Reapply logic (called on startup + config changes)
function applyConfig(source) {
    log(`⚡ applyConfig called (source=${source})`);

    // Clean old edges
    unregisterScreenEdges();

    // KWin doesn’t signal script-settings updates.
    // Piggyback off of edge-changes signal, saves us a lazy-reconfigure
    // Current config
    let cfg = {};
    Object.values(EDGE_MAP).forEach(info => {
        cfg[info.compKey] = getConfig(info.compKey);
        cfg[info.actKey]  = getConfig(info.actKey);
    });

    // System Settings assigned edges
    let edgesRaw = readConfig("BorderActivate", "");
    registerEdges(edgesRaw, cfg);
}

// --- DBus invocation helper for global shortcuts & commands ---
function invokeGlobalShortcut(component, action) {
    try {
        const service = "org.kde.kglobalaccel";
        const path = "/component/" + component;
        const iface = "org.kde.kglobalaccel.Component";
        const method = "invokeShortcut";

        log(`→ DBus call: ${service} ${path} ${iface}.${method}("${action}")`);
        callDBus(service, path, iface, method, action);
    } catch (e) {
        log(`❌ DBus invoke failed for ${component}.${action}: ${e}`);
    }
}

// --- Watch for config changes (system edges + after auto-reconfigure)
options.configChanged.connect(() => {
    DEBUG_LOGGING = readConfig("debugLogging", false, "Script-customscreenedgeactions");
    log("⚙️ configChanged fired → debugLogging=" + DEBUG_LOGGING);
    applyConfig("configChanged");
});

// --- Initial startup
applyConfig("startup");
