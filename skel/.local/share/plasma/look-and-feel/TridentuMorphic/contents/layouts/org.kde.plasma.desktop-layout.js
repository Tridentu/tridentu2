var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
                {
                    "config": {
                        "/Appearance": {
                            "smoothHands": "true"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "com.jaxparrow07.nothingkdewidgets.analogclock",
                    "title": "Nothing Analog Clock"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "com.jaxparrow07.nothingkdewidgets.date",
                    "title": "Nothing Date"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "geometry.height": 0,
                    "geometry.width": 0,
                    "geometry.x": 0,
                    "geometry.y": 0,
                    "plugin": "com.jaxparrow07.nothingkdewidgets.battery",
                    "title": "Nothing Devices and Battery"
                }
            ],
            "config": {
                "/": {
                    "ItemGeometries-1920x1080": "Applet-1150:1648,0,240,224,0;Applet-1147:1632,240,272,272,0;Applet-1152:1647.99,512.01,240,240,0;",
                    "ItemGeometriesHorizontal": "Applet-1150:1648,0,240,224,0;Applet-1147:1632,240,272,272,0;Applet-1152:1647.99,512.01,240,240,0;",
                    "formfactor": "0",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.rain"
                },
                "/ConfigDialog": {
                    "DialogHeight": "630",
                    "DialogWidth": "810"
                },
                "/Wallpaper/luisbocanegra.smart.video.wallpaper.reborn/General": {
                    "ChangeWallpaperMode": "0",
                    "EffectsPauseVideo": "blendchanges",
                    "EffectsPlayVideo": "blur",
                    "LastVideo": "file:///home/tridentulive/Videos/Seas_Wallpaper.mp4",
                    "VideoUrls": "[{\"filename\":\"file:///home/tridentulive/Videos/Seas_Wallpaper.mp4\",\"enabled\":true,\"duration\":0,\"customDuration\":0,\"playbackRate\":0,\"alternativePlaybackRate\":0,\"loop\":false}]"
                }
            },
            "wallpaperPlugin": "org.kde.rain"
        }
    ],
    "panels": [
        {
            "alignment": "center",
            "applets": [
                {
                    "config": {
                        "/": {
                            "popupHeight": "518",
                            "popupSizeOwner": "appgrid:535x518",
                            "popupWidth": "535"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "categoryFoldersEnabled": "true",
                            "customButtonImage": "distributor-logo-tridentu",
                            "favoritesPortedToKAstats": "true",
                            "hoverAnimation": "3",
                            "icon": "/usr/share/pixmaps/tridentu2-skeuomorphic.png",
                            "iconSize": "1",
                            "menuButtonIcon": "mx-boot-options",
                            "shakeOnOpen": "true",
                            "showActionLabels": "true",
                            "showFavoritesFirst": "true",
                            "startWithFavorites": "true",
                            "systemFavorites": "suspend\\,hibernate\\,reboot\\,shutdown",
                            "terminalShell": "/bin/zsh",
                            "useCustomButtonImage": "true",
                            "useSystemCategories": "true"
                        }
                    },
                    "plugin": "dev.xarbit.appgrid.panel"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "height": "90",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"textColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "launchers": "applications:systemsettings.desktop,applications:org.kde.discover.desktop,preferred://filemanager,preferred://browser,[e23ac593-ec33-4d26-8fd7-22c8312cd374]\napplications:org.kde.plasma.lookandfeelexplorer.desktop"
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
            "height": 5,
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
                            "widgetButtonsAuroraeTheme": "Nothing",
                            "widgetButtonsIconsTheme": "Aurorae",
                            "widgetButtonsMargins": "5",
                            "windowTitleHideEmpty": "true",
                            "windowTitleSource": "AppName",
                            "windowTitleSourceMaximized": "AppName",
                            "windowTitleUndefined": "Home"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "903",
                            "DialogWidth": "937"
                        },
                        "/Effects": {
                            "effects": "{\"name\":\"White Glow\"\\,\"shadowOpacity\":0.5\\,\"shadowColor\":{\"r\":1\\,\"g\":1\\,\"b\":1\\,\"a\":1\\,\"hsvHue\":-1\\,\"hsvSaturation\":0\\,\"hsvValue\":1\\,\"hslHue\":-1\\,\"hslSaturation\":0\\,\"hslLightness\":1\\,\"valid\":true}\\,\"maskEnabled\":false\\,\"maskInverted\":false}"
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
                            "popupHeight": "431",
                            "popupWidth": "580"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "clock24": "false",
                            "fuenteNumeros": "Cabin Medium",
                            "fuenteUi": "Cabin Medium"
                        }
                    },
                    "plugin": "org.omar.nothingisland"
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
