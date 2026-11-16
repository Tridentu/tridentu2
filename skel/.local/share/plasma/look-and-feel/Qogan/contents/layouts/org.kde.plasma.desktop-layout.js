var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
                {
                    "config": {
                        "/General": {
                            "customized": "true",
                            "hiddenTiles": "cores,processes,power,disk,battery,pet,calendar,note,worldclock,focus,uptime,temps",
                            "petCare": "{\"fed\":1793067188,\"washed\":1793067188,\"played\":1793067188,\"petted\":1793067188,\"relieved\":1793067188,\"seen\":1793067543,\"poops\":0,\"puddles\":0}",
                            "tileOrder": "clock,specs,cpu,gpu,temps,memory,network,cores,processes,power,disk,battery,pet,photo,media,calendar,quote,note,worldclock,focus,uptime",
                            "uptimeRecord": "49182"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "io.github.solidget",
                    "title": "Solidget"
                }
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "Applet-3132:1360,0,544,960,0;",
                    "ItemGeometriesHorizontal": "Applet-3132:1360,0,544,960,0;",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/org.kde.image/General": {
                    "Image": "file:///usr/share/backgrounds/Layan.png",
                    "SlidePaths": "/home/tridentulive/.local/share/wallpapers/,/usr/share/wallpapers/"
                }
            },
            "wallpaperPlugin": "org.kde.image"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "612",
                            "popupSizeOwner": "appgrid:646x612",
                            "popupWidth": "646"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "categoryBarDisplay": "2",
                            "categoryFoldersEnabled": "true",
                            "customButtonImage": "distributor-logo-tridentu",
                            "favoritesPortedToKAstats": "true",
                            "hoverAnimation": "3",
                            "iconSize": "1",
                            "shakeOnOpen": "true",
                            "sortMode": "2",
                            "startWithFavorites": "true",
                            "terminalShell": "/bin/zsh",
                            "useCustomButtonImage": "true",
                            "useSystemCategories": "true"
                        }
                    },
                    "plugin": "dev.xarbit.appgrid.panel"
                },
                {
                    "config": {
                        "/General": {
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/General": {
                            "launchers": "applications:systemsettings.desktop,applications:org.kde.discover.desktop,preferred://filemanager"
                        }
                    },
                    "plugin": "org.kde.plasma.icontasks"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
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
                            "mediaColorMode": "on",
                            "panelIcon": "theme:xfdashboard",
                            "showUptime": "false",
                            "useAccentOff": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/Layout": {
                            "buttonsJson": "[{\"preset\":\"wifi\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"bluetooth\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"airplane\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"profile\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"dnd\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"caffeine\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"night\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"dark\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"mic\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"capture\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"record\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"picker\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"}]",
                            "darkScheme": "QogirDark",
                            "lightScheme": "LayanLight"
                        }
                    },
                    "plugin": "org.kontrol.center"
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
            "height": 4,
            "hiding": "normal",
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
                        "/Appearance": {
                            "isBold": "true",
                            "txt": "%a"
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
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "desktopWrapOn": "false",
                            "dotShape": "1",
                            "dotSizeCustom": "12",
                            "dynamicColorsEnabled": "true",
                            "navigationMode": "1"
                        }
                    },
                    "plugin": "org.sakibreza279.kspatium"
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
                            "popupHeight": "645",
                            "popupWidth": "700"
                        },
                        "/Events": {
                            "taskSummaryDay": "2026-10-27"
                        },
                        "/General": {
                            "v72Migration": "true",
                            "v73Migration": "true"
                        }
                    },
                    "plugin": "org.kde.plasma.eventcalendar"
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
                            "popupHeight": "361",
                            "popupWidth": "360"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "compactProgressPosition": "bottom",
                            "compactShowProgress": "true",
                            "enableVisualizer": "false"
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
                            "barColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "barGap": "10",
                            "centeredBars": "true",
                            "circleModeSize": "0.99",
                            "disableLeftClick": "true",
                            "eqEnabled": "true",
                            "fillWave": "false",
                            "inactiveBlockColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"textColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "length": "150",
                            "outputChannels": "stereo",
                            "pinnedDownSides": "true",
                            "roundedBars": "true",
                            "waveFillColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":7,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "waveMode": "1",
                            "waveSimulateWaveform": "true"
                        }
                    },
                    "plugin": "luisbocanegra.audio.visualizer"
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
                            "iconSize": "150"
                        }
                    },
                    "plugin": "com.github.rifkiaz.macosbattery"
                },
                {
                    "config": {
                        "/Appearance": {
                            "widgetElements": "windowCloseButton,windowMaximizeButton,windowMinimizeButton",
                            "widgetElementsDisabledMode": "Hide",
                            "widgetHorizontalAlignment": "4"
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
        },
        {
            "alignment": "center",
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
                            "aqiShowCa": "true",
                            "aqiShowUs": "true",
                            "dualTempEnabled": "true",
                            "dualTempSeparator": " | ",
                            "headerShowDateTime": "true",
                            "iconGlowEnabled": "true",
                            "panelIconTheme": "custom",
                            "panelSimpleHorizontalContent": "icon_only",
                            "panelSimpleIconStyle": "colorful",
                            "panelSimpleLayoutType": "2",
                            "precipitationUnit": "in",
                            "pressureUnit": "inHg",
                            "showTempUnit": "true",
                            "simpleFontAutoSz": "16",
                            "simpleIconAutoSz": "48",
                            "simplePanelDim": "40",
                            "simplePanelIsVertical": "true",
                            "simplePanelLargeDim": "48",
                            "temperatureUnit": "F",
                            "tooltipIconTheme": "custom",
                            "widgetIconTheme": "kde",
                            "windSpeedUnit": "mph"
                        }
                    },
                    "plugin": "org.kde.plasma.advanced-weather-widget"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "216",
                            "popupWidth": "217"
                        }
                    },
                    "plugin": "org.kde.kupapplet"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "456",
                            "popupWidth": "533"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "afEv3046": "1792785048746 q 00 15,59 1890x930|00 15,59 1890x930|00 15,59 1890x930|00 15,59 1890x930|00 15,59 1890x930|00 0,0 1920x1080|00 0,1000 1920x80|00 0,0 1920x48|00 0,32 1890x930|00 0,487 48x106|00 48,307 541x464",
                            "afMapH": "464",
                            "afMapW": "540",
                            "afMapY": "308",
                            "chromeH": "8",
                            "chromeW": "8",
                            "dynamicResize": "true",
                            "folderCols": "8",
                            "folderIcon": "folder-applications",
                            "folderRows": "7",
                            "iconScale": "8"
                        }
                    },
                    "plugin": "appfolder"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        }
                    },
                    "plugin": "org.kde.plasma.calculator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "251",
                            "popupWidth": "252"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma_applet_dict"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        }
                    },
                    "plugin": "org.kde.plasma.fifteenpuzzle"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "525"
                        },
                        "/General": {
                            "defaultDeviceId": "7e981b8248af4e28baa28949a9e7a83e",
                            "defaultDeviceName": "Galaxy A17 5G"
                        }
                    },
                    "plugin": "com.comexpertise.plasma.kdeconnectsms"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "504",
                            "popupWidth": "541"
                        }
                    },
                    "plugin": "io.github.navrocky.keeplet"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "3",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                }
            },
            "height": 4,
            "hiding": "autohide",
            "location": "left",
            "maximumLength": 67.5,
            "minimumLength": 67.5,
            "offset": 0
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
