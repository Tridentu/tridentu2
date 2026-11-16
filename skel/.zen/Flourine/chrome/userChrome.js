// userChrome.js bootstrap loader for Sine / fx-autoconfig
(function() {
    if (location || !window.Services) return;

    try {
        // Points the bootloader to read scripts inside the chrome/JS folder
        const chromeDir = Services.dirsvc.get("UChrm", Components.interfaces.nsIFile);
        const jsDir = chromeDir.clone();
        jsDir.append("JS");

        if (jsDir.exists() && jsDir.isDirectory()) {
            // Initialize Sine's core components
            const sineInit = jsDir.clone();
            sineInit.append("sine-core.js");
            if (sineInit.exists()) {
                Services.scriptloader.loadSubScript(Components.classes["@mozilla.org/network/io-service;1"]
                .getService(Components.interfaces.nsIIOService)
                .newFileURI(sineInit).spec, window);
            }
        }
    } catch (e) {
        Components.utils.reportError(e);
    }
})();
