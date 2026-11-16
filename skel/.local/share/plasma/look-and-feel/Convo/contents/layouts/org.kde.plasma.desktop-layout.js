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
                    "wallpaperplugin": "org.kde.potd"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/com.plasma.wallpaper.wallhaven/General": {
                    "FillMode": "2",
                    "FollowSystemTheme": "true",
                    "currentWallpaperThumbnail": "https://th.wallhaven.cc/small/od/od5pq5.jpg",
                    "lastValidImagePath": "https://w.wallhaven.cc/full/od/wallhaven-od5pq5.jpg"
                },
                "/Wallpaper/com.wenyin.bingwallpapersource/General": {
                    "SelectedFile": "20261010.jpg"
                },
                "/Wallpaper/org.kde.potd/General": {
                    "Provider": "bing",
                    "UpdateOverMeteredConnection": "1"
                }
            },
            "wallpaperPlugin": "org.kde.potd"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "775",
                            "popupWidth": "845"
                        }
                    },
                    "plugin": "org.kweleven.start"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "buttonColorizeCustom": "#ffffff",
                            "disableButtonInactiveSvg": "true",
                            "disableInactiveIndicators": "true",
                            "floatingIconShadow": "true",
                            "floatingIconShadowType": "1",
                            "groupedTaskVisualization": "1",
                            "hoverBounce": "true",
                            "hoverEffectsEnabled": "true",
                            "iconSizeOverride": "true",
                            "indicatorCustomColor": "#ffffff",
                            "indicatorDesaturate": "true",
                            "indicatorProgress": "true",
                            "indicatorProgressColor": "#8fbcbb",
                            "indicatorsEnabled": "1",
                            "maxStripes": "2",
                            "notificationBadges": "true",
                            "taskHoverEffect": "false"
                        }
                    },
                    "plugin": "org.kombatant.fancytasks_rld"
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
                            "popupHeight": "433",
                            "popupWidth": "540"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "brightnessShowOsd": "true",
                            "showUnavailable": "true",
                            "unavailableTiles": "keyboardBacklight"
                        }
                    },
                    "plugin": "io.github.cir0cuit.mobilitycenter"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "461",
                            "popupWidth": "340"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "popupTimeFormat": "h:mm:ss AP",
                            "timeFormat": "h:mm AP"
                        }
                    },
                    "plugin": "org.kde.kclockcalendar"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.showdesktop"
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
                            "overrideElementsMaximized": "true",
                            "widgetElements": "windowIcon,windowTitle",
                            "widgetElementsDisabledMode": "Hide",
                            "widgetElementsMaximized": "windowIcon,windowTitle",
                            "windowTitleSource": "AppName",
                            "windowTitleSourceMaximized": "AppName",
                            "windowTitleUndefined": "Home"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "com.github.antroids.application-title-bar"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.appmenu"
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
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "dotSizeCustom": "12",
                            "dynamicColorsEnabled": "true",
                            "spacingFactor": "0.3"
                        }
                    },
                    "plugin": "org.sakibreza279.kspatium"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.showActivityManager"
                },
                {
                    "config": {
                        "/Appearance": {
                            "overrideElementsMaximized": "true",
                            "widgetElements": "",
                            "widgetElementsDisabledMode": "Hide",
                            "widgetElementsMaximized": "windowCloseButton,windowMaximizeButton,windowMinimizeButton",
                            "windowTitleHideEmpty": "true"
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
            "height": 4,
            "hiding": "dodgewindows",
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
