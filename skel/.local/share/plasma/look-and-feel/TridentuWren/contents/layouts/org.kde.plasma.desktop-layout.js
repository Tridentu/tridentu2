var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "",
                    "ItemGeometriesHorizontal": "",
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
                    "Image": "file:///usr/share/backgrounds/FairyWren.Wallpaper.Dark.4K.png",
                    "SlidePaths": "/,\\,,\\\\,\\,,\\,,h,\\,,\\\\,\\,,\\,,o,\\,,\\\\,\\,,\\,,m,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,t,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,i,\\,,\\\\,\\,,\\,,d,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,n,\\,,\\\\,\\,,\\,,t,\\,,\\\\,\\,,\\,,u,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,i,\\,,\\\\,\\,,\\,,v,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,.,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,o,\\,,\\\\,\\,,\\,,c,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,s,\\,,\\\\,\\,,\\,,h,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,w,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,p,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,p,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,s,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,\\\\,\\\\,\\,,\\\\,\\,,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,u,\\,,\\\\,\\,,\\,,s,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,s,\\,,\\\\,\\,,\\,,h,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,/,\\,,\\\\,\\,,\\,,w,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,l,\\,,\\\\,\\,,\\,,p,\\,,\\\\,\\,,\\,,a,\\,,\\\\,\\,,\\,,p,\\,,\\\\,\\,,\\,,e,\\,,\\\\,\\,,\\,,r,\\,,\\\\,\\,,\\,,s,\\,,\\\\,\\,,\\,,/"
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
                            "popupHeight": "602",
                            "popupSizeOwner": "appgrid:637x602",
                            "popupWidth": "637"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "categoryBarDisplay": "2",
                            "categoryFoldersEnabled": "true",
                            "customButtonImage": "/usr/share/pixmaps/tridentu.png",
                            "favoritesPortedToKAstats": "true",
                            "hoverAnimation": "3",
                            "iconSize": "1",
                            "menuButtonIcon": "xfdashboard",
                            "shakeOnOpen": "true",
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
                    },
                    "plugin": "org.kde.plasma.marginsseparator"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "buttonColorizeCustom": "#ffffff",
                            "disableInactiveIndicators": "true",
                            "groupedTaskVisualization": "1",
                            "iconSizeOverride": "true",
                            "indicatorCustomColor": "#ffffff",
                            "indicatorProgress": "true",
                            "indicatorProgressColor": "#00ff00",
                            "launchers": "applications:systemsettings.desktop,applications:org.kde.discover.desktop,preferred://filemanager,applications:zen.desktop",
                            "maxStripes": "2",
                            "notificationBadges": "true"
                        }
                    },
                    "plugin": "org.kombatant.fancytasks_rld"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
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
            "height": 6,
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
                            "altTxt": "Tridentu 2",
                            "fontSize": "14",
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
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "431",
                            "popupWidth": "580"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "clock24": "false",
                            "colorAlerta": "215,25,33",
                            "colorFondo": "0,10,26",
                            "colorInvertida": "1,175,248",
                            "colorTarjeta": "0,10,27",
                            "fuenteNumeros": "Fantasque Sans Mono",
                            "fuenteUi": "Cabin"
                        }
                    },
                    "plugin": "org.omar.nothingisland"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.panelspacer"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "69",
                            "popupWidth": "476"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "afEv1524": "1791073303049 q 00 0,48 1890x930|00 0,48 1890x930|00 15,75 1890x898|00 0,48 1890x930|00 18,48 1884x960|00 0,48 1890x930|00 0,0 1920x1080|00 0,1000 1920x80|00 0,0 1920x64|00 1393,64 519x111"
                        }
                    },
                    "plugin": "appfolder"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "displayedText": "Name",
                            "showActivityIcon": "false"
                        }
                    },
                    "plugin": "org.kde.plasma.showActivityManager"
                },
                {
                    "config": {
                        "/Appearance": {
                            "overrideElementsMaximized": "true",
                            "widgetElements": "",
                            "widgetElementsDisabledMode": "Hide",
                            "widgetElementsMaximized": "windowCloseButton,windowMaximizeButton,windowMinimizeButton"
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
            "height": 5,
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
