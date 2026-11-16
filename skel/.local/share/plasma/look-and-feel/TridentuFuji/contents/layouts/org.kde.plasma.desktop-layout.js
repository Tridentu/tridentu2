var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "showSecondHand": "true"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "org.kde.plasma.analogclock",
                    "title": "Analog Clock"
                }
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "Applet-3182:832,400,272,272,0;",
                    "ItemGeometriesHorizontal": "Applet-3182:832,400,272,272,0;",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "Librepixel.Wallpaper.Dinamic"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/Librepixel.Wallpaper.Dinamic/General": {
                    "model": "/home/tridentulive/.local/share/plasma/wallpapers/Librepixel.Wallpaper.Dinamic/contents/ui/BigSur/1.jpg,/home/tridentulive/.local/share/plasma/wallpapers/Librepixel.Wallpaper.Dinamic/contents/ui/BigSur/2.jpg,/home/tridentulive/.local/share/plasma/wallpapers/Librepixel.Wallpaper.Dinamic/contents/ui/BigSur/3.jpg,/home/tridentulive/.local/share/plasma/wallpapers/Librepixel.Wallpaper.Dinamic/contents/ui/BigSur/4.jpg"
                }
            },
            "wallpaperPlugin": "Librepixel.Wallpaper.Dinamic"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "493",
                            "popupWidth": "619"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "customButtonImage": "xfdashboard",
                            "favoritesPortedToKAstats": "true",
                            "floating": "true",
                            "offsetX": "25",
                            "useCustomButtonImage": "true",
                            "useSystemFontSettings": "true"
                        }
                    },
                    "plugin": "dev.xarbit.appgrid"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "height": "75",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#000000\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "368",
                            "popupWidth": "517"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "dockItemsJson": "[\n    {\n        \"_comment\": \"Pinned application. Runs command and can expose optional right-click actions.\",\n        \"type\": \"app\",\n        \"name\": \"Zen\",\n        \"icon\": \"zen-browser\",\n        \"command\": \"/usr/bin/zen %u\",\n        \"actions\": [\n            {\n                \"name\": \"New Window\",\n                \"icon\": \"window-new-symbolic\",\n                \"command\": \"zen --new-window\",\n                \"appId\": \"z\"\n            },\n            {\n                \"name\": \"New Tab\",\n                \"icon\": \"tab-new-symbolic\",\n                \"command\": \"zen --new-tab about:newtab\",\n                \"appId\": \"z\"\n            },\n            {\n                \"name\": \"Private Window\",\n                \"icon\": \"view-private-symbolic\",\n                \"command\": \"zen --private-window\",\n                \"appId\": \"z\"\n            },\n            {\n                \"name\": \"Profile Manager\",\n                \"icon\": \"preferences-desktop-user\",\n                \"command\": \"zen --ProfileManager\",\n                \"appId\": \"z\"\n            }\n        ],\n        \"description\": \"Zen Browser\",\n        \"appId\": \"zen\",\n        \"storageId\": \"zen.desktop\"\n    },\n    {\n        \"_comment\": \"Pinned application. command should be the executable or action to launch.\",\n        \"type\": \"app\",\n        \"name\": \"Konsole\",\n        \"icon\": \"utilities-terminal\",\n        \"command\": \"konsole\"\n    },\n    {\n        \"_comment\": \"Folder item. Groups common user folders inside a Plasma-themed popup.\",\n        \"type\": \"folder\",\n        \"name\": \"Home\",\n        \"icon\": \"user-home\",\n        \"layout\": \"grid\",\n        \"columns\": 3,\n        \"rows\": 0,\n        \"popupMaxWidth\": 0,\n        \"popupMaxHeight\": 0,\n        \"innerIconSize\": 48,\n        \"showLabels\": true,\n        \"closeOnLaunch\": true,\n        \"apps\": [\n            {\n                \"type\": \"app\",\n                \"name\": \"Home\",\n                \"icon\": \"user-home\",\n                \"command\": \"xdg-open \\\"$HOME\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Documents\",\n                \"icon\": \"folder-documents\",\n                \"command\": \"xdg-open \\\"$(xdg-user-dir DOCUMENTS)\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Downloads\",\n                \"icon\": \"folder-downloads\",\n                \"command\": \"xdg-open \\\"$(xdg-user-dir DOWNLOAD)\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Pictures\",\n                \"icon\": \"folder-pictures\",\n                \"command\": \"xdg-open \\\"$(xdg-user-dir PICTURES)\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Music\",\n                \"icon\": \"folder-music\",\n                \"command\": \"xdg-open \\\"$(xdg-user-dir MUSIC)\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Videos\",\n                \"icon\": \"folder-videos\",\n                \"command\": \"xdg-open \\\"$(xdg-user-dir VIDEOS)\\\"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Applications\",\n                \"icon\": \"folder-appimage\",\n                \"command\": \"xdg-open \\\"~/Applications\\\"\",\n                \"appId\": \"xdg-open\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Macros\",\n                \"icon\": \"folder-code\",\n                \"command\": \"\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Projects\",\n                \"icon\": \"folder-projects\",\n                \"command\": \"xdg-open \\\"~/Projects\\\"\",\n                \"appId\": \"xdg-open\"\n            }\n        ]\n    },\n    {\n        \"_comment\": \"Folder item in detailed mode. Useful for larger groups where labels and commands matter.\",\n        \"type\": \"folder\",\n        \"name\": \"LibreOffice\",\n        \"icon\": \"folder-documents\",\n        \"layout\": \"detailed\",\n        \"columns\": 0,\n        \"rows\": 0,\n        \"popupMaxWidth\": 0,\n        \"popupMaxHeight\": 0,\n        \"innerIconSize\": 48,\n        \"showLabels\": true,\n        \"closeOnLaunch\": true,\n        \"apps\": [\n            {\n                \"type\": \"app\",\n                \"name\": \"Writer\",\n                \"icon\": \"libreoffice-writer\",\n                \"command\": \"libreoffice --writer\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Calc\",\n                \"icon\": \"libreoffice-calc\",\n                \"command\": \"libreoffice --calc\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Impress\",\n                \"icon\": \"libreoffice-impress\",\n                \"command\": \"libreoffice --impress\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Draw\",\n                \"icon\": \"libreoffice-draw\",\n                \"command\": \"libreoffice --draw\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"LibreOffice Math\",\n                \"icon\": \"libreoffice-math\",\n                \"command\": \"libreoffice --math\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"LibreOffice Base\",\n                \"icon\": \"libreoffice-base\",\n                \"command\": \"libreoffice --base\"\n            }\n        ],\n        \"sourceType\": \"manual\",\n        \"sourcePath\": \"\",\n        \"sourceCategory\": \"Development\"\n    },\n    {\n        \"_comment\": \"Category container. Defaults to Graphics and can be refreshed from the user's installed launchers.\",\n        \"type\": \"folder\",\n        \"name\": \"Graphics\",\n        \"icon\": \"folder-pictures\",\n        \"layout\": \"list\",\n        \"sourceType\": \"category\",\n        \"sourceCategory\": \"Graphics\",\n        \"columns\": 0,\n        \"rows\": 0,\n        \"popupMaxWidth\": 0,\n        \"popupMaxHeight\": 0,\n        \"innerIconSize\": 48,\n        \"showLabels\": false,\n        \"sourcePath\": \"\",\n        \"closeOnLaunch\": true,\n        \"apps\": [\n            {\n                \"type\": \"app\",\n                \"name\": \"Gwenview\",\n                \"icon\": \"gwenview\",\n                \"command\": \"gwenview\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Spectacle\",\n                \"icon\": \"spectacle\",\n                \"command\": \"spectacle\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Krita\",\n                \"icon\": \"krita\",\n                \"command\": \"krita\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"Inkscape\",\n                \"icon\": \"inkscape\",\n                \"command\": \"inkscape\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"GIMP\",\n                \"icon\": \"gimp\",\n                \"command\": \"gimp\"\n            },\n            {\n                \"type\": \"app\",\n                \"name\": \"KolourPaint\",\n                \"icon\": \"kolourpaint\",\n                \"command\": \"kolourpaint\"\n            }\n        ]\n    },\n    {\n        \"_comment\": \"Trash item. Opens the trash, can show empty/full state, and can accept dropped files.\",\n        \"type\": \"trash\",\n        \"name\": \"Trash\",\n        \"icon\": \"user-trash\",\n        \"fullIcon\": \"user-trash-full\",\n        \"showState\": true,\n        \"acceptDrops\": true\n    },\n    {\n        \"_comment\": \"Welcome note. Demonstrates the editable note item and can be removed by the user.\",\n        \"type\": \"note\",\n        \"name\": \"Welcome note\",\n        \"icon\": \"knotes\",\n        \"note\": \"Thank you for choosing Punchi Dock.\\n\\nPlease consider leaving a comment or reporting bugs on KDE Store or GitHub; your feedback helps improve the project.\\n\\n(This is a welcome note: you can edit it, delete it, or move it whenever you like.)\",\n        \"popupWidth\": 380,\n        \"popupHeight\": 260\n    },\n    {\n        \"_comment\": \"Persistent marker that selects where open applications are rendered without storing dynamic tasks.\",\n        \"type\": \"dynamic-applications\",\n        \"name\": \"Open applications\"\n    }\n]"
                        }
                    },
                    "plugin": "org.kde.plasma.punchi-dock-remastered"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "441",
                            "popupWidth": "290"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "showDevices": "false",
                            "showSearches": "false",
                            "showTimeline": "false",
                            "widgetWidth": "290"
                        }
                    },
                    "plugin": "org.kde.placesWidget"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "height": 5.0625,
            "hiding": "autohide",
            "location": "bottom",
            "maximumLength": 120,
            "minimumLength": 120,
            "offset": 0
        },
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "309",
                            "popupWidth": "240"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "customButtonImage": "distributor-logo-tridentu",
                            "menuJson": "[\n  {\n    \"name\": \"About This Computer\",\n    \"icon\": \"help-hint\",\n    \"command\": \"kinfocenter\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"System Preferences...\",\n    \"icon\": \"settings-configure\",\n    \"command\": \"systemsettings\"\n  },\n  {\n    \"name\": \"App Store...\",\n    \"icon\": \"update-none\",\n    \"command\": \"plasma-discover\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"Force Quit...\",\n    \"icon\": \"error\",\n    \"command\": \"qdbus-qt6 org.kde.KWin /KWin org.kde.KWin.killWindow\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"Sleep\",\n    \"icon\": \"system-suspend\",\n    \"command\": \"systemctl suspend\"\n  },\n  {\n    \"name\": \"Restart...\",\n    \"icon\": \"system-reboot\",\n    \"command\": \"qdbus-qt6 org.kde.LogoutPrompt /LogoutPrompt org.kde.LogoutPrompt.promptReboot\"\n  },\n  {\n    \"name\": \"Shut Down...\",\n    \"icon\": \"system-shutdown\",\n    \"command\": \"qdbus-qt6 org.kde.LogoutPrompt /LogoutPrompt org.kde.LogoutPrompt.promptShutDown\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"Lock Screen\",\n    \"icon\": \"system-lock-screen\",\n    \"command\": \"qdbus-qt6 org.freedesktop.ScreenSaver /ScreenSaver org.freedesktop.ScreenSaver.Lock\"\n  },\n  {\n    \"name\": \"Log Out\",\n    \"icon\": \"system-log-out\",\n    \"command\": \"qdbus-qt6 org.kde.LogoutPrompt /LogoutPrompt org.kde.LogoutPrompt.promptLogout\"\n  }\n]",
                            "showIcons": "true",
                            "useCustomButtonImage": "true"
                        }
                    },
                    "plugin": "org.yazidzm010101.kMenu"
                },
                {
                    "config": {
                        "/Appearance": {
                            "fontSize": "14",
                            "isBold": "true",
                            "txt": "%a"
                        },
                        "/Behavior": {
                            "filterByScreen": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.windowtitlereborn"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.appmenu"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "height": "75",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#000000\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "458",
                            "popupWidth": "300"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "colorsFromAlbumCover": "true",
                            "compactHideAlbumForSingles": "true",
                            "compactProgressColorSource": "art",
                            "compactProgressHeight": "2",
                            "compactProgressPosition": "bottom",
                            "compactShowProgress": "true",
                            "compactTextColorSource": "art",
                            "customFont": "Cabin,10,-1,5,400,1,0,0,0,0,0,0,0,0,0,1,Italic,0,0",
                            "enableVisualizer": "false",
                            "fallbackToIconWhenArtNotAvailable": "true",
                            "mediaProgressInPanel": "true",
                            "noMediaText": "No media available",
                            "pauseTextScrollingWhileMediaIsNotPlaying": "true",
                            "preferredPlayerIdentity": "Mozilla zen",
                            "showWhenNoMedia": "true",
                            "songTextAlignment": "2",
                            "textScrollingResetOnPause": "true",
                            "useAlbumCoverAsPanelIcon": "true",
                            "useCustomFont": "true",
                            "visualizerBars": "30",
                            "visualizerBehindOpacity": "0.2",
                            "visualizerColor": "#3498db",
                            "visualizerHeight": "50",
                            "visualizerPositionCompact": "left"
                        }
                    },
                    "plugin": "org.forgedRice.plasma.mediacontroller.improved"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "451",
                            "popupWidth": "450"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "barColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Header\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "disableLeftClick": "true",
                            "drawInactiveBlocks": "true",
                            "eqEnabled": "true",
                            "hideWhenIdle": "true",
                            "inactiveBlockColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"textColor\",\"systemColorSet\":\"View\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "pinnedDownSides": "true",
                            "visualizerStyle": "2",
                            "waveFillColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":7,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "waveMode": "1"
                        }
                    },
                    "plugin": "luisbocanegra.audio.visualizer"
                },
                {
                    "config": {
                        "/General": {
                            "screenWidth": "1920"
                        }
                    },
                    "plugin": "luisbocanegra.panelspacer.extended"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        }
                    },
                    "plugin": "com.mike.desktop"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "170",
                            "popupWidth": "306"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "iconAspect": "225",
                            "iconSize": "150",
                            "textSize": "150"
                        }
                    },
                    "plugin": "com.github.rifkiaz.macosbattery"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "451",
                            "popupWidth": "810"
                        },
                        "/Appearance": {
                            "autoFontAndSize": "false",
                            "boldText": "true",
                            "dateDisplayFormat": "BesideTime",
                            "dateFormat": "longDate",
                            "enabledCalendarPlugins": "holidaysevents,astronomicalevents",
                            "fontFamily": "Cabin",
                            "fontSize": "8",
                            "fontStyleName": "SemiBold",
                            "fontWeight": "600"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/Events": {
                            "enabledCalendarPlugins": "holidaysevents\\,astronomicalevents",
                            "taskSummaryDay": "2026-10-27"
                        },
                        "/General": {
                            "popupMode": "month",
                            "v71Migration": "true",
                            "v72Migration": "true",
                            "v73Migration": "true"
                        },
                        "/Google%20Calendar": {
                            "calendarIdList": "",
                            "googleAccounts": "W10="
                        }
                    },
                    "plugin": "org.kde.plasma.eventcalendar"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        },
                        "/Appearance": {
                            "dateFormat": "full-us",
                            "panelIcon": "theme:xfdashboard",
                            "showUptime": "false",
                            "useAccentOff": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/Layout": {
                            "buttonsJson": "[{\"preset\":\"wifi\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"bluetooth\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"airplane\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"profile\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"dnd\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"caffeine\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"night\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"dark\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"mic\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"capture\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"record\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"picker\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"}]"
                        }
                    },
                    "plugin": "org.kontrol.center"
                },
                {
                    "config": {
                        "/Appearance": {
                            "widgetButtonsIconsTheme": "Aurorae",
                            "widgetElements": "windowCloseButton,windowMaximizeButton,windowMinimizeButton"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "com.github.antroids.application-title-bar"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "2",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "height": 3,
            "hiding": "normal",
            "location": "top",
            "maximumLength": 120,
            "minimumLength": 120,
            "offset": 0
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
