var plasma = getApiVersion(1);

var layout = {
    "desktops": [
        {
            "applets": [
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "customized": "true",
                            "dataUnits": "decimal",
                            "hiddenTiles": "cores,power,disk,battery,pet,worldclock,focus,temps,specs,gpu,media,calendar,processes,uptime,bluetooth",
                            "networkBits": "true",
                            "petCare": "{\"fed\":1794577118,\"washed\":1794577118,\"played\":1794577118,\"petted\":1794577118,\"relieved\":1794577118,\"seen\":1794589579,\"poops\":0,\"puddles\":0}",
                            "petGround": "auto",
                            "tileOrder": "clock,specs,cpu,gpu,memory,temps,network,cores,processes,power,disk,battery,pet,photo,media,calendar,quote,note,worldclock,focus,uptime,bluetooth,health",
                            "updateCheckedDay": "2026-11-13",
                            "updateLatest": "0.10.7",
                            "updateNotes": "{\"version\":\"0.10.7\",\"items\":[\"Now playing finds your song. After a browser tab stops playing, the browser can leave an empty player behind, and the tile used to go blank even with Spotify paused on a song. It now shows whatever is playing, or else a song that's paused.\",\"Tests on Arch run again: the check updates the system before adding Python.\"]}",
                            "uptimeColor": "accent",
                            "uptimeFont": "Cabin",
                            "uptimeLabel": "On for",
                            "uptimeRecord": "70352",
                            "uptimeScene": "orbit",
                            "uptimeShowRecord": "true",
                            "uptimeWeight": "regular",
                            "weatherUnit": "f"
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
                    "ItemGeometries-1920x1080": "Applet-3786:1360,0,512,928,0;",
                    "ItemGeometriesHorizontal": "Applet-3786:1360,0,512,928,0;",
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
                    "Image": "file:///usr/share/backgrounds/CPUCity.png",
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
                            "popupHeight": "782",
                            "popupWidth": "1142"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "aiChatEnabled": "false",
                            "appDescription": "below",
                            "cellSize": "12",
                            "configSchemaVersion": "4",
                            "customAvatarPath": "file:///usr/share/pixmaps/tridentu.png",
                            "defaultTileColorMode": "theme",
                            "defaultTileGradient": "true",
                            "dockedSidebarWidth": "40",
                            "favGridCols": "25",
                            "favGridColsDockedAlphabetical": "25",
                            "favGridColsDockedCategories": "28",
                            "favoritesPortedToKAstats": "true",
                            "firstRun": "false",
                            "floating": "true",
                            "icon": "/usr/share/pixmaps/tridentu.png",
                            "launcherPosition": "0",
                            "popupHeight": "781",
                            "popupHeightDockedAlphabetical": "781",
                            "popupHeightDockedCategories": "708",
                            "popupWidthDockedAlphabetical": "1142",
                            "popupWidthDockedCategories": "1249",
                            "presetTilesFolder": "%PICTURES%/TiledMenu",
                            "runAsRootInTerminal": "true",
                            "searchFieldFollowsTheme": "true",
                            "showPinButton": "true",
                            "showPopularTab": "true",
                            "showTileTooltips": "true",
                            "sidebarCollapsibleSearchResults": "true",
                            "sidebarFollowsTheme": "true",
                            "sidebarHideBorder": "true",
                            "sidebarShortcuts": "xdg:VIDEOS,xdg:MUSIC,xdg:DOCUMENTS,xdg:PICTURES,org.kde.dolphin.desktop,systemsettings.desktop",
                            "surfaceShadowDarkness": "darker",
                            "surfaceShadowSize": "large",
                            "surfaceStyle": "theme",
                            "tileHoverEffect": "holographic",
                            "tileLabelAlignment": "center",
                            "tileModel": "PHRpbGVzPgogIDx0aWxlPgogICAgPHByb3AgbmFtZT0iaCIgdHlwZT0iaW50Ij4xPC9wcm9wPgogICAgPHByb3AgbmFtZT0ibGFiZWwiIHR5cGU9InN0cmluZyI+UHJvZHVjdGl2aXR5PC9wcm9wPgogICAgPHByb3AgbmFtZT0idGlsZVR5cGUiIHR5cGU9InN0cmluZyI+Z3JvdXA8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJ1cmwiIHR5cGU9InN0cmluZyI+PC9wcm9wPgogICAgPHByb3AgbmFtZT0idyIgdHlwZT0iaW50Ij42PC9wcm9wPgogICAgPHByb3AgbmFtZT0ieCIgdHlwZT0iaW50Ij4wPC9wcm9wPgogICAgPHByb3AgbmFtZT0ieSIgdHlwZT0iaW50Ij4wPC9wcm9wPgogIDwvdGlsZT4KICA8dGlsZT4KICAgIDxwcm9wIG5hbWU9ImJhY2tncm91bmRDb2xvciIgdHlwZT0ic3RyaW5nIj4jODBhNzMzMjU8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJmYXZvcml0ZUlkIiB0eXBlPSJzdHJpbmciPmh0dHBzOi8vbWFpbC5nb29nbGUuY29tL21haWwvdS8wLyNpbmJveDwvcHJvcD4KICAgIDxwcm9wIG5hbWU9ImgiIHR5cGU9ImludCI+MjwvcHJvcD4KICAgIDxwcm9wIG5hbWU9Imljb24iIHR5cGU9InN0cmluZyI+bWFpbC1tZXNzYWdlPC9wcm9wPgogICAgPHByb3AgbmFtZT0ibGFiZWwiIHR5cGU9InN0cmluZyI+R21haWw8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJsYXVuY2hVcmwiIHR5cGU9InN0cmluZyI+aHR0cHM6Ly9tYWlsLmdvb2dsZS5jb20vbWFpbC91LzAvI2luYm94PC9wcm9wPgogICAgPHByb3AgbmFtZT0idXJsIiB0eXBlPSJzdHJpbmciPmh0dHBzOi8vbWFpbC5nb29nbGUuY29tL21haWwvdS8wLyNpbmJveDwvcHJvcD4KICAgIDxwcm9wIG5hbWU9InciIHR5cGU9ImludCI+MjwvcHJvcD4KICAgIDxwcm9wIG5hbWU9IngiIHR5cGU9ImludCI+MDwvcHJvcD4KICAgIDxwcm9wIG5hbWU9InkiIHR5cGU9ImludCI+MTwvcHJvcD4KICA8L3RpbGU+CiAgPHRpbGU+CiAgICA8cHJvcCBuYW1lPSJoIiB0eXBlPSJpbnQiPjE8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJsYWJlbCIgdHlwZT0ic3RyaW5nIj5FeHBsb3JlPC9wcm9wPgogICAgPHByb3AgbmFtZT0idGlsZVR5cGUiIHR5cGU9InN0cmluZyI+Z3JvdXA8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJ1cmwiIHR5cGU9InN0cmluZyI+PC9wcm9wPgogICAgPHByb3AgbmFtZT0idyIgdHlwZT0iaW50Ij42PC9wcm9wPgogICAgPHByb3AgbmFtZT0ieCIgdHlwZT0iaW50Ij4wPC9wcm9wPgogICAgPHByb3AgbmFtZT0ieSIgdHlwZT0iaW50Ij4zPC9wcm9wPgogIDwvdGlsZT4KICA8dGlsZT4KICAgIDxwcm9wIG5hbWU9ImZhdm9yaXRlSWQiIHR5cGU9InN0cmluZyI+cHJlZmVycmVkOi8vYnJvd3NlcjwvcHJvcD4KICAgIDxwcm9wIG5hbWU9ImgiIHR5cGU9ImludCI+MjwvcHJvcD4KICAgIDxwcm9wIG5hbWU9ImxhdW5jaFVybCIgdHlwZT0ic3RyaW5nIj5wcmVmZXJyZWQ6Ly9icm93c2VyPC9wcm9wPgogICAgPHByb3AgbmFtZT0idXJsIiB0eXBlPSJzdHJpbmciPnByZWZlcnJlZDovL2Jyb3dzZXI8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJ3IiB0eXBlPSJpbnQiPjI8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJ4IiB0eXBlPSJpbnQiPjA8L3Byb3A+CiAgICA8cHJvcCBuYW1lPSJ5IiB0eXBlPSJpbnQiPjQ8L3Byb3A+CiAgPC90aWxlPgo8L3RpbGVzPg==",
                            "tileTabStyle": "pills",
                            "tileTabs": "W3siaWQiOiIxIiwibmFtZSI6IkhvbWUiLCJpY29uIjoiaG9tZSIsInRpbGVzIjpbeyJ4IjowLCJ5IjowLCJ3IjoxNywiaCI6MSwidXJsIjoiIiwidGlsZVR5cGUiOiJncm91cCIsImxhYmVsIjoiICAgIFV0aWxpdGllcyIsImdyb3VwQXJlYUgiOjExLCJzaG93SWNvbiI6dHJ1ZSwiaWNvbiI6ImFwcGxpY2F0aW9ucy11dGlsaXRpZXMiLCJiYWNrZ3JvdW5kQ29sb3IiOiIjZWIwMDAwIn0seyJ4IjozLCJ5IjoxLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmtvbnNvbGUuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtvbnNvbGUuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua29uc29sZS5kZXNrdG9wIn0seyJ4IjoxLCJ5IjozLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmFyay5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUuYXJrLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmFyay5kZXNrdG9wIn0seyJ4Ijo1LCJ5IjoxLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmRvbHBoaW4uZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmRvbHBoaW4uZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUuZG9scGhpbi5kZXNrdG9wIn0seyJ4Ijo1LCJ5IjozLCJ3IjoyLCJoIjoyLCJ1cmwiOiJpby5naXRodWIudHJpZGVudHUuZXNzYXlzLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoiaW8uZ2l0aHViLnRyaWRlbnR1LmVzc2F5cy5kZXNrdG9wIiwibGF1bmNoVXJsIjoiaW8uZ2l0aHViLnRyaWRlbnR1LmVzc2F5cy5kZXNrdG9wIn0seyJ4Ijo3LCJ5IjoxLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmljb25leHBsb3Jlci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUuaWNvbmV4cGxvcmVyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmljb25leHBsb3Jlci5kZXNrdG9wIn0seyJ4Ijo3LCJ5IjozLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLm9rdWxhci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUub2t1bGFyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLm9rdWxhci5kZXNrdG9wIn0seyJ4Ijo5LCJ5IjoxLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmt3cml0ZS5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUua3dyaXRlLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmt3cml0ZS5kZXNrdG9wIn0seyJ4Ijo5LCJ5IjozLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmthdGUuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmthdGUuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua2F0ZS5kZXNrdG9wIn0seyJ4IjoxMSwieSI6MSwidyI6MiwiaCI6MiwidXJsIjoiaW8uZ2l0aHViLlFhbGN1bGF0ZS5xYWxjdWxhdGUtcXQuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJpby5naXRodWIuUWFsY3VsYXRlLnFhbGN1bGF0ZS1xdC5kZXNrdG9wIiwibGF1bmNoVXJsIjoiaW8uZ2l0aHViLlFhbGN1bGF0ZS5xYWxjdWxhdGUtcXQuZGVza3RvcCJ9LHsieCI6MTEsInkiOjMsInciOjIsImgiOjIsInVybCI6Inplbi5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Inplbi5kZXNrdG9wIiwibGF1bmNoVXJsIjoiemVuLmRlc2t0b3AifSx7IngiOjEzLCJ5IjozLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmtvbG91cnBhaW50LmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5rb2xvdXJwYWludC5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5rb2xvdXJwYWludC5kZXNrdG9wIn0seyJ4IjowLCJ5IjoxMiwidyI6MTcsImgiOjEsInVybCI6IiIsInRpbGVUeXBlIjoiZ3JvdXAiLCJsYWJlbCI6IiAgIFN5c3RlbSIsImdyb3VwQXJlYUgiOjEyLCJiYWNrZ3JvdW5kQ29sb3IiOiIjMDA1NGY2Iiwic2hvd0ljb24iOnRydWUsImljb24iOiJhcHBsaWNhdGlvbnMtc3lzdGVtIn0seyJ4IjoyLCJ5IjoxOSwidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5wbGFzbWEtc3lzdGVtbW9uaXRvci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUucGxhc21hLXN5c3RlbW1vbml0b3IuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUucGxhc21hLXN5c3RlbW1vbml0b3IuZGVza3RvcCJ9LHsieCI6OCwieSI6MTcsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUucGxhc21hLmxvb2thbmRmZWVsZXhwbG9yZXIuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLnBsYXNtYS5sb29rYW5kZmVlbGV4cGxvcmVyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLnBsYXNtYS5sb29rYW5kZmVlbGV4cGxvcmVyLmRlc2t0b3AifSx7IngiOjYsInkiOjEzLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmRpc2NvdmVyLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5kaXNjb3Zlci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5kaXNjb3Zlci5kZXNrdG9wIn0seyJ4IjowLCJ5IjoxNywidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rb25zb2xlLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5rb25zb2xlLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmtvbnNvbGUuZGVza3RvcCJ9LHsieCI6MCwieSI6MTMsInciOjIsImgiOjIsInVybCI6Im5tLWNvbm5lY3Rpb24tZWRpdG9yLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoibm0tY29ubmVjdGlvbi1lZGl0b3IuZGVza3RvcCIsImxhdW5jaFVybCI6Im5tLWNvbm5lY3Rpb24tZWRpdG9yLmRlc2t0b3AifSx7IngiOjIsInkiOjEzLCJ3IjoyLCJoIjoyLCJ1cmwiOiJpby5naXRodWIuc3RyYW5kemVuLkFwcEltYWdlTWFuYWdlci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6ImlvLmdpdGh1Yi5zdHJhbmR6ZW4uQXBwSW1hZ2VNYW5hZ2VyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJpby5naXRodWIuc3RyYW5kemVuLkFwcEltYWdlTWFuYWdlci5kZXNrdG9wIn0seyJ4Ijo0LCJ5IjoxMywidyI6MiwiaCI6MiwidXJsIjoiYnRvcC5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6ImJ0b3AuZGVza3RvcCIsImxhdW5jaFVybCI6ImJ0b3AuZGVza3RvcCJ9LHsieCI6MTMsInkiOjEsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUucGxhc21hLmVtb2ppZXIuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLnBsYXNtYS5lbW9qaWVyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLnBsYXNtYS5lbW9qaWVyLmRlc2t0b3AifSx7IngiOjEyLCJ5IjoxMywidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5maWxlbGlnaHQuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmZpbGVsaWdodC5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5maWxlbGlnaHQuZGVza3RvcCJ9LHsieCI6MTAsInkiOjEzLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcuZmNpdHguZmNpdHg1LW1pZ3JhdG9yLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmZjaXR4LmZjaXR4NS1taWdyYXRvci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmZjaXR4LmZjaXR4NS1taWdyYXRvci5kZXNrdG9wIn0seyJ4Ijo4LCJ5IjoxMywidyI6MiwiaCI6MiwidXJsIjoib3JnLmZjaXR4LkZjaXR4NS5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5mY2l0eC5GY2l0eDUuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5mY2l0eC5GY2l0eDUuZGVza3RvcCJ9LHsieCI6MCwieSI6MTUsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUua2luZm9jZW50ZXIuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtpbmZvY2VudGVyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmtpbmZvY2VudGVyLmRlc2t0b3AifSx7IngiOjMsInkiOjMsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUuZ3dlbnZpZXcuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmd3ZW52aWV3LmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmd3ZW52aWV3LmRlc2t0b3AifSx7IngiOjIsInkiOjE1LCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmtiYWNrdXAuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtiYWNrdXAuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua2JhY2t1cC5kZXNrdG9wIn0seyJ4Ijo0LCJ5IjoxNSwidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rZGVjb25uZWN0LmFwcC5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUua2RlY29ubmVjdC5hcHAuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua2RlY29ubmVjdC5hcHAuZGVza3RvcCJ9LHsieCI6NiwieSI6MTUsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUucGFydGl0aW9ubWFuYWdlci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUucGFydGl0aW9ubWFuYWdlci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5wYXJ0aXRpb25tYW5hZ2VyLmRlc2t0b3AifSx7IngiOjEwLCJ5IjoxNSwidyI6MiwiaCI6MiwidXJsIjoia2xhc3N5LXNldHRpbmdzLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoia2xhc3N5LXNldHRpbmdzLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJrbGFzc3ktc2V0dGluZ3MuZGVza3RvcCJ9LHsieCI6OCwieSI6MTUsInciOjIsImgiOjIsInVybCI6ImtiZC1sYXlvdXQtdmlld2VyNS5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6ImtiZC1sYXlvdXQtdmlld2VyNS5kZXNrdG9wIiwibGF1bmNoVXJsIjoia2JkLWxheW91dC12aWV3ZXI1LmRlc2t0b3AifSx7IngiOjEyLCJ5IjoxNSwidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rbWl4LmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5rbWl4LmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmttaXguZGVza3RvcCJ9LHsieCI6MiwieSI6MTcsInciOjIsImgiOjIsInVybCI6Imt2YW50dW1tYW5hZ2VyLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoia3ZhbnR1bW1hbmFnZXIuZGVza3RvcCIsImxhdW5jaFVybCI6Imt2YW50dW1tYW5hZ2VyLmRlc2t0b3AifSx7IngiOjQsInkiOjE3LCJ3IjoyLCJoIjoyLCJ1cmwiOiJjdXBzLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoiY3Vwcy5kZXNrdG9wIiwibGF1bmNoVXJsIjoiY3Vwcy5kZXNrdG9wIn0seyJ4Ijo2LCJ5IjoxNywidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rbWVudWVkaXQuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmttZW51ZWRpdC5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5rbWVudWVkaXQuZGVza3RvcCJ9LHsieCI6MTAsInkiOjE3LCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLnBsYXNtYS50aGVtZWV4cGxvcmVyLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5wbGFzbWEudGhlbWVleHBsb3Jlci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5wbGFzbWEudGhlbWVleHBsb3Jlci5kZXNrdG9wIn0seyJ4Ijo0LCJ5IjoxOSwidyI6MiwiaCI6MiwidXJsIjoic3lzdGVtc2V0dGluZ3MuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJzeXN0ZW1zZXR0aW5ncy5kZXNrdG9wIiwibGF1bmNoVXJsIjoic3lzdGVtc2V0dGluZ3MuZGVza3RvcCJ9LHsieCI6MCwieSI6MTksInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUuc3dlZXBlci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUuc3dlZXBlci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5zd2VlcGVyLmRlc2t0b3AifSx7IngiOjE3LCJ5IjowLCJ3Ijo2LCJoIjo1LCJ1cmwiOiIiLCJ0aWxlVHlwZSI6Imhlcm8iLCJzdWJUaWxlcyI6W3siYmFja2dyb3VuZEltYWdlIjoiZmlsZTovLy91c3Ivc2hhcmUvcGl4bWFwcy90cmlkZW50dS5wbmciLCJsYXVuY2hVcmwiOiJodHRwczovL3RyaWRlbnR1Mi5taXJhaGV6ZS5vcmciLCJsYWJlbCI6IlRyaWRlbnR1IDIgV2lraSIsImljb25OYW1lIjoiIiwic2hvd0Rvd25sb2FkZWRJbmZvIjpmYWxzZSwic3RvcmVUaXRsZSI6IiIsInN0b3JlRGVzY3JpcHRpb24iOiIiLCJpZ2RiVGFncyI6W10sInN0ZWFtQXBwSWQiOiIifV0sImF1dG9TY3JvbGxFbmFibGVkIjp0cnVlLCJhdXRvU2Nyb2xsSW50ZXJ2YWwiOjUwMDB9LHsieCI6MTIsInkiOjE3LCJ3IjoyLCJoIjoyLCJ1cmwiOiJyZXN0YXJ0UGxhc21hLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoicmVzdGFydFBsYXNtYS5kZXNrdG9wIiwibGF1bmNoVXJsIjoiZmlsZTovLy91c3Ivc2hhcmUvYXBwbGljYXRpb25zL3Jlc3RhcnRQbGFzbWEuZGVza3RvcCIsImxhYmVsIjoiUmVzdGFydCBQbGFzbWEiLCJpY29uIjoicGxhc21hIn0seyJ4IjoxLCJ5Ijo1LCJ3IjoxNCwiaCI6NiwidXJsIjoiIiwidGlsZVR5cGUiOiJoZXJvIiwic3ViVGlsZXMiOlt7ImJhY2tncm91bmRJbWFnZSI6ImZpbGU6Ly8vdXNyL3NoYXJlL3BpeG1hcHMvdHJpZGVudHUucG5nIiwibGF1bmNoVXJsIjoiaHR0cHM6Ly90cmlkZW50dS5naXRodWIuaW8iLCJsYWJlbCI6IlRyaWRlbnR1IDIgSG9tZXBhZ2UiLCJpY29uTmFtZSI6IiIsInNob3dEb3dubG9hZGVkSW5mbyI6ZmFsc2UsInN0b3JlVGl0bGUiOiIiLCJzdG9yZURlc2NyaXB0aW9uIjoiIiwiaWdkYlRhZ3MiOltdLCJzdGVhbUFwcElkIjoiIn1dLCJhdXRvU2Nyb2xsRW5hYmxlZCI6dHJ1ZSwiYXV0b1Njcm9sbEludGVydmFsIjo1MDAwfSx7IngiOjEsInkiOjEsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUua2hlbHBjZW50ZXIuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtoZWxwY2VudGVyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmtoZWxwY2VudGVyLmRlc2t0b3AifV19LHsiaWQiOiJ0YWJfMSIsIm5hbWUiOiJQb3B1bGFyIiwiaWNvbiI6InZpZXctc3RhdGlzdGljcyIsImtpbmQiOiJtb3N0VXNlZCIsInRpbGVzIjpbXSwibWFuYWdlZCI6dHJ1ZX0seyJpZCI6InRhYl8yIiwibmFtZSI6IkVkdWNhdGlvbiIsImljb24iOiJib29rcmVhZGVyIiwidGlsZXMiOlt7IngiOjEsInkiOjEsInciOjE4LCJoIjoxLCJ1cmwiOiIiLCJ0aWxlVHlwZSI6Imdyb3VwIiwibGFiZWwiOiJPZmZpY2UgVG9vbHMiLCJncm91cEFyZWFIIjo1LCJzaG93SWNvbiI6dHJ1ZSwiaWNvbiI6ImFwcGxpY2F0aW9ucy1vZmZpY2UifSx7IngiOjIsInkiOjIsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUuZHJhd3kuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmRyYXd5LmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmRyYXd5LmRlc2t0b3AifSx7IngiOjQsInkiOjIsInciOjIsImgiOjIsInVybCI6ImlvLmdpdGh1Yi50cmlkZW50dS5lc3NheXMuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJpby5naXRodWIudHJpZGVudHUuZXNzYXlzLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJpby5naXRodWIudHJpZGVudHUuZXNzYXlzLmRlc2t0b3AifSx7IngiOjYsInkiOjIsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUua2FsYXJtLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5rYWxhcm0uZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua2FsYXJtLmRlc2t0b3AifSx7IngiOjgsInkiOjIsInciOjIsImgiOjIsInVybCI6Im9yZy5rb25lZHJpdmUuS09uZURyaXZlLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtvbmVkcml2ZS5LT25lRHJpdmUuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rb25lZHJpdmUuS09uZURyaXZlLmRlc2t0b3AifSx7IngiOjEwLCJ5IjoyLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmtvbnRhY3QuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtvbnRhY3QuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua29udGFjdC5kZXNrdG9wIn0seyJ4IjoxMiwieSI6MiwidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rd3JpdGUuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmt3cml0ZS5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5rd3JpdGUuZGVza3RvcCJ9LHsieCI6MTQsInkiOjIsInciOjIsImgiOjIsInVybCI6ImN1cHMuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJjdXBzLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJjdXBzLmRlc2t0b3AifSx7IngiOjE2LCJ5IjoyLCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLm9rdWxhci5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUub2t1bGFyLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLm9rdWxhci5kZXNrdG9wIn0seyJ4IjoyLCJ5Ijo0LCJ3IjoyLCJoIjoyLCJ1cmwiOiJici5lbmcuc2lsYXMucXBkZnRvb2xzLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoiYnIuZW5nLnNpbGFzLnFwZGZ0b29scy5kZXNrdG9wIiwibGF1bmNoVXJsIjoiYnIuZW5nLnNpbGFzLnFwZGZ0b29scy5kZXNrdG9wIn0seyJ4Ijo0LCJ5Ijo0LCJ3IjoyLCJoIjoyLCJ1cmwiOiJpby5naXRodWIuUWFsY3VsYXRlLnFhbGN1bGF0ZS1xdC5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6ImlvLmdpdGh1Yi5RYWxjdWxhdGUucWFsY3VsYXRlLXF0LmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJpby5naXRodWIuUWFsY3VsYXRlLnFhbGN1bGF0ZS1xdC5kZXNrdG9wIn0seyJ4Ijo2LCJ5Ijo0LCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmttb3V0aC5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUua21vdXRoLmRlc2t0b3AiLCJsYXVuY2hVcmwiOiJvcmcua2RlLmttb3V0aC5kZXNrdG9wIn0seyJ4Ijo4LCJ5Ijo0LCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLmtyZmIuZGVza3RvcCIsImZhdm9yaXRlSWQiOiJvcmcua2RlLmtyZmIuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua3JmYi5kZXNrdG9wIn0seyJ4IjoxMCwieSI6NCwidyI6MiwiaCI6MiwidXJsIjoib3JnLmtkZS5rdG5lZi5kZXNrdG9wIiwiZmF2b3JpdGVJZCI6Im9yZy5rZGUua3RuZWYuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua3RuZWYuZGVza3RvcCJ9LHsieCI6MTIsInkiOjQsInciOjIsImgiOjIsInVybCI6Im9yZy5rZGUua21haWwyLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5rbWFpbDIuZGVza3RvcCIsImxhdW5jaFVybCI6Im9yZy5rZGUua21haWwyLmRlc2t0b3AifSx7IngiOjE0LCJ5Ijo0LCJ3IjoyLCJoIjoyLCJ1cmwiOiJvcmcua2RlLnNpZXZlZWRpdG9yLmRlc2t0b3AiLCJmYXZvcml0ZUlkIjoib3JnLmtkZS5zaWV2ZWVkaXRvci5kZXNrdG9wIiwibGF1bmNoVXJsIjoib3JnLmtkZS5zaWV2ZWVkaXRvci5kZXNrdG9wIn1dfV0=",
                            "tiles": "[{\"metadata\":{\"name\":\"General\",\"alignment\":1,\"grouping\":true,\"icon\":\"applications-utilities\"},\"plugin\":\"category\",\"tileWidth\":10,\"tileHeight\":1,\"column\":0,\"row\":0},{\"metadata\":{\"name\":\"Konsole\",\"icon\":\"utilities-terminal\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.konsole.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":0,\"row\":1},{\"metadata\":{\"name\":\"KWrite\",\"icon\":\"kwrite\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.kwrite.desktop\",\"backColor\":\"#eceff4\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":2,\"row\":1},{\"metadata\":{\"name\":\"Gwenview\",\"icon\":\"org.kde.gwenview\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.gwenview.desktop\",\"backColor\":\"#eceff4\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":4,\"row\":1},{\"metadata\":{\"name\":\"Discover\",\"icon\":\"plasmadiscover\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.discover.desktop\",\"backColor\":\"#eceff4\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":6,\"row\":1},{\"metadata\":{\"name\":\"Dolphin\",\"icon\":\"org.kde.dolphin\",\"useCustomBack\":false,\"useCustomFront\":false,\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.dolphin.desktop\",\"backColor\":\"#eceff4\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":8,\"row\":1},{\"metadata\":{\"name\":\"System\",\"alignment\":1,\"grouping\":true,\"icon\":\"applications-system\"},\"plugin\":\"category\",\"tileWidth\":10,\"tileHeight\":1,\"column\":0,\"row\":3},{\"metadata\":{\"name\":\"System Settings\",\"icon\":\"preferences-system\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"systemsettings.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":0,\"row\":4},{\"metadata\":{\"name\":\"System Monitor\",\"icon\":\"utilities-system-monitor\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.plasma-systemmonitor.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":2,\"row\":4},{\"metadata\":{\"name\":\"Manage Printing\",\"icon\":\"cups\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"cups.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":4,\"row\":4},{\"metadata\":{\"name\":\"Kvantum Manager\",\"icon\":\"kvantum\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"kvantummanager.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":6,\"row\":4},{\"metadata\":{\"name\":\"Keyboard layout viewer\",\"icon\":\"input-keyboard\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"kbd-layout-viewer5.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":8,\"row\":4},{\"metadata\":{\"name\":\"Klassy Settings\",\"icon\":\"klassy-settings\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"klassy-settings.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":0,\"row\":6},{\"metadata\":{\"name\":\"KDE Partition Manager\",\"icon\":\"partitionmanager\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.partitionmanager.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":2,\"row\":6},{\"metadata\":{\"name\":\"Info Center\",\"icon\":\"hwinfo\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.kinfocenter.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":4,\"row\":6},{\"metadata\":{\"name\":\"Fcitx 5 Migration Wizard\",\"icon\":\"fcitx\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.fcitx.fcitx5-migrator.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":6,\"row\":6},{\"metadata\":{\"name\":\"Crashed Processes Viewer\",\"icon\":\"tools-report-bug\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"org.kde.drkonqi.coredump.gui.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":8,\"row\":6},{\"metadata\":{\"name\":\"btop++\",\"icon\":\"btop\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"btop.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":0,\"row\":8},{\"metadata\":{\"name\":\"Advanced Network Configuration\",\"icon\":\"preferences-system-network\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"nm-connection-editor.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":2,\"row\":8},{\"metadata\":{\"name\":\"AppImage Manager\",\"icon\":\"appimagemanager\",\"useCustomBack\":false,\"useCustomFront\":false,\"backColor\":\"#eceff4\",\"frontColor\":\"#001621\",\"actionType\":0,\"action\":\"io.github.strandzen.AppImageManager.desktop\"},\"plugin\":\"icon\",\"tileWidth\":2,\"tileHeight\":2,\"column\":4,\"row\":8}]",
                            "useSystemFontSettings": "true",
                            "useTileTabs": "true"
                        }
                    },
                    "plugin": "org.github.kombatant.tiled_rld"
                },
                {
                    "config": {
                        "/General": {
                            "height": "80",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "545",
                            "popupWidth": "544"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "afEv1063": "1790782945658 q 00 0,0 1920x1080|00 0,32 1890x1006|00 0,32 1890x1006|00 0,32 1920x1048|00 0,0 1920x48|00 0,1016 1920x64|00 1856,296 64x488|00 15,59 1890x1006|00 8,463 552x553",
                            "afEv1635": "1791405881480 q 00 0,0 1920x1080|00 15,59 1890x1006|00 15,59 1890x1006|00 15,59 1890x1006|00 48,48 1498x863|00 0,0 1920x48|00 0,1016 1920x64|00 1856,252 64x576|00 15,59 1890x1006|00 15,59 1890x1006|00 8,463 552x553",
                            "afEv1884": "8 00 8,302 1152x714",
                            "afEv2214": "1791776487868 q 00 0,32 1890x1006|00 0,32 1890x1006|00 15,59 1890x1006|00 0,0 1920x1080|00 0,0 1920x48|00 0,1016 1920x64|00 1856,252 64x576|00 8,302 1091x714",
                            "afEv2740": "1792686215329 q 00 0,32 1890x1006|00 0,32 1890x1006|00 448,96 1023x984|00 0,0 1920x1080|00 0,0 1920x48|00 0,1016 1920x64|00 1856,252 64x576|00 0,32 1920x1048|00 551,224 818x663",
                            "afEv3603": "2 00 551,224 819x663",
                            "afEv3727": "1793761271980 q 00 15,59 1890x1006|00 0,0 1920x1080|00 0,0 1920x48|00 0,1016 1920x64|00 1856,274 64x532|00 15,59 1890x1006|00 15,59 1890x1006|00 8,463 552x553",
                            "afEv3790": "1794418572304 q 00 422,245 964x544|00 426,271 968x541|00 410,32 968x1080|00 15,59 1890x1006|00 0,0 1920x1080|00 0,0 1920x48|00 0,1016 1920x64|00 1856,274 64x532|00 8,463 552x553",
                            "afMapH": "552",
                            "afMapW": "552",
                            "afMapX": "8",
                            "chromeH": "8",
                            "chromeW": "8",
                            "dynamicResize": "true",
                            "folderApps": "[{\"desktop\":\"/usr/share/applications/systemsettings.desktop\",\"name\":\"System Settings\",\"icon\":\"preferences-system\"},{\"desktop\":\"/usr/share/applications/zen.desktop\",\"name\":\"Zen\",\"icon\":\"zen-browser\"},{\"desktop\":\"/usr/share/applications/org.kde.konsole.desktop\",\"name\":\"Konsole\",\"icon\":\"utilities-terminal\"},{\"desktop\":\"/usr/share/applications/org.kde.discover.desktop\",\"name\":\"Discover\",\"icon\":\"plasmadiscover\"},{\"desktop\":\"/usr/share/applications/restartPlasma.desktop\",\"name\":\"Restart Plasma\",\"icon\":\"plasma\"}]",
                            "folderCols": "8",
                            "folderIcon": "com.github.zren.tiledmenu",
                            "folderRows": "8"
                        }
                    },
                    "plugin": "appfolder"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "1015",
                            "DialogWidth": "945"
                        },
                        "/General": {
                            "buttonColorizeCustom": "#ffffff",
                            "buttonColorizeInactive": "true",
                            "disableInactiveIndicators": "true",
                            "floatingIconShadow": "true",
                            "floatingIconShadowType": "1",
                            "groupedTaskVisualization": "1",
                            "hoverBounce": "true",
                            "hoverEffectsEnabled": "true",
                            "iconZoomFactor": "15",
                            "indicatorCustomColor": "#ffffff",
                            "indicatorDesaturate": "true",
                            "indicatorGrow": "true",
                            "indicatorProgress": "true",
                            "indicatorProgressColor": "#a3be8c",
                            "indicatorStyle": "1",
                            "indicatorsEnabled": "1",
                            "launchers": "applications:org.kde.discover.desktop,applications:org.kde.dolphin.desktop,applications:zen.desktop",
                            "maxStripes": "2",
                            "minimizedWindowPreview": "true",
                            "notificationBadges": "true",
                            "taskHoverEffectStyle": "1"
                        }
                    },
                    "plugin": "org.kombatant.fancytasks_rld"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "225",
                            "popupWidth": "340"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "panelIcon": "system-run",
                            "title": "Macros"
                        }
                    },
                    "plugin": "cz.janakd.commandbuttons"
                },
                {
                    "config": {
                        "/General": {
                            "height": "80",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.systemtray"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "451",
                            "popupWidth": "810"
                        },
                        "/Agenda": {
                            "tasksFilter": "list:acc_mw0r068b_dld3::MDEwMzEyMjEwNDIwMTM4Njk0NzU6MDow"
                        },
                        "/Appearance": {
                            "enabledCalendarPlugins": "holidaysevents,astronomicalevents",
                            "fontWeight": "400",
                            "showDate": "false"
                        },
                        "/Calendar": {
                            "firstDayOfWeek": "0"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "811"
                        },
                        "/Events": {
                            "dailyAgendaDay": "2026-11-13",
                            "dailyAgendaEnabled": "true",
                            "enabledCalendarPlugins": "holidaysevents.so,astronomicalevents.so,pimevents.so",
                            "eventReminderSfxEnabled": "true",
                            "eventReminderSfxPath": "message-new-instant.oga",
                            "eventReminderTimeout": "0",
                            "eventStartingSfxPath": "message-new-instant.oga",
                            "glanceShareEvents": "true",
                            "taskSummaryDay": "2026-11-13"
                        },
                        "/General": {
                            "clockTimeFormat1": "h:mm AP",
                            "popupLastView": "month",
                            "popupMode": "month",
                            "popupOpenLastView": "true",
                            "v182Migration": "true",
                            "v71Migration": "true",
                            "v72Migration": "true",
                            "v73Migration": "true"
                        },
                        "/Google%20Calendar": {
                            "calendarIdList": "",
                            "googleAccounts": "W10=",
                            "googleColorPalette": "system"
                        },
                        "/Weather": {
                            "dayShowMoon": "true",
                            "weatherChartStyle": "fancy",
                            "weatherUnits": "imperial"
                        }
                    },
                    "plugin": "org.kde.plasma.eventcalendar"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "height": "80",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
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
                            "buttonsJson": "[{\"preset\":\"wifi\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"bluetooth\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"airplane\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"profile\",\"size\":\"large\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"large\"},{\"preset\":\"dnd\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"caffeine\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"night\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"dark\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"mic\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"capture\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"record\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"},{\"preset\":\"picker\",\"size\":\"small\",\"label\":\"\",\"icon\":\"\",\"cmdOn\":\"\",\"cmdOff\":\"\",\"arg\":\"\",\"uid\":\"\",\"group\":\"small\"}]",
                            "darkScheme": "NordSur",
                            "lightScheme": "BreezeArctic"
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
                },
                "/General": {
                    "OriginalHiding": ""
                }
            },
            "height": 4,
            "hiding": "dodgewindows",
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
                            "popupHeight": "137",
                            "popupWidth": "240"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "customButtonImage": "/usr/share/pixmaps/tridentu.png",
                            "menuJson": "[\n  {\n    \"name\": \"About This Computer\",\n    \"icon\": \"help-hint\",\n    \"command\": \"kinfocenter\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"App Store...\",\n    \"icon\": \"update-none\",\n    \"command\": \"plasma-discover\"\n  },\n  {\n    \"name\": \"Force Quit...\",\n    \"icon\": \"error\",\n    \"command\": \"qdbus-qt6 org.kde.KWin /KWin org.kde.KWin.killWindow\"\n  },\n  {\n    \"separator\": true\n  },\n  {\n    \"name\": \"Sleep\",\n    \"icon\": \"system-suspend\",\n    \"command\": \"systemctl suspend\"\n  }\n]",
                            "showIcons": "true",
                            "useCustomButtonImage": "true"
                        }
                    },
                    "plugin": "org.yazidzm010101.kMenu"
                },
                {
                    "config": {
                        "/General": {
                            "height": "80",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/Appearance": {
                            "fontSize": "14",
                            "txt": "%a"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/Substitutions": {
                            "subsMatchApp": "\"Telegram Desktop\",\"Gimp-.*\",\"soffice.bin\",\"Spotify.*\",\"Kate.*\",\"katvan.*\"",
                            "subsMatchTitle": "\".*\",\".*\",\".*\",\".*\",\".*\",\".*\"",
                            "subsReplace": "\"Telegram\",\"Gimp\",\"LibreOffice\",\"Spotify\",\"Kate : %w\",\"Katvan\""
                        }
                    },
                    "plugin": "org.kde.plasma.windowtitlereborn"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "bottomMargin": "1",
                            "fontSize": "10",
                            "itemSpacing": "6",
                            "showLabel": "false"
                        }
                    },
                    "plugin": "io.github.sidneicjr28.desktopmenu"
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
                            "contextMenuActions": "[{\"action\":\"custom_command,Custom Command\",\"command\":\"plasma-systemmonitor\",\"url\":\"\",\"icon\":\"utilities-system-monitor\",\"name\":\"System Monitor\",\"isEnabled\":true}]",
                            "notificationType": "2",
                            "screenWidth": "1920"
                        }
                    },
                    "plugin": "luisbocanegra.panelspacer.extended"
                },
                {
                    "config": {
                        "/": {
                            "UserBackgroundHints": "StandardBackground"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "alternateCardStyle": "true",
                            "icon": "preferences-desktop-activities",
                            "smoothWindowPreviews": "true"
                        }
                    },
                    "plugin": "stakillion.veronica.overview"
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
                            "currentDesktopSelected": "ShowDesktop",
                            "displayedText": "Number",
                            "dotShape": "4",
                            "dotSizeCustom": "12",
                            "indicatorStyle": "Numbers",
                            "scrollCyclic": "true",
                            "showOnlyCurrentScreen": "true",
                            "showWindowIcons": "true"
                        },
                        "/Labels": {
                            "lblFontBold": "true",
                            "lblFontSize": "10",
                            "lblGap": "1",
                            "lblMargin": "1"
                        },
                        "/Numbers": {
                            "numFontBold": "true",
                            "numFontSize": "12"
                        }
                    },
                    "plugin": "org.sakibreza279.kspatium"
                },
                {
                    "config": {
                        "/General": {
                            "height": "80",
                            "initialized": "true",
                            "lineColor": "{\"enabled\":true,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1}"
                        }
                    },
                    "plugin": "luisbocanegra.advanced_separator"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "631",
                            "popupWidth": "630"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kmoji.plasma"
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
                            "compactProgressColorSource": "art",
                            "compactProgressPosition": "bottom",
                            "compactShowProgress": "true",
                            "enableVisualizer": "false",
                            "hideWhenIdle": "true",
                            "visualizerHeight": "20"
                        }
                    },
                    "plugin": "org.forgedRice.plasma.mediacontroller.improved"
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
                            "barColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":1,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "disableLeftClick": "true",
                            "drawInactiveBlocks": "true",
                            "eqEnabled": "true",
                            "hideWhenIdle": "true",
                            "inactiveBlockColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"textColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":1,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}",
                            "length": "100",
                            "outputChannels": "stereo",
                            "visualizerStyle": "2",
                            "waveFillColors": "{\"enabled\":false,\"lightness\":0.5,\"saturation\":0.5,\"alpha\":0.3,\"systemColor\":\"highlightColor\",\"systemColorSet\":\"Window\",\"custom\":\"#013eff\",\"list\":[\"#ED8796\",\"#A6DA95\",\"#EED49F\",\"#8AADF4\",\"#F5BDE6\",\"#8BD5CA\",\"#f5a97f\"],\"reverseList\":false,\"followColor\":0,\"saturationEnabled\":false,\"lightnessEnabled\":false,\"sourceType\":7,\"smoothGradient\":true,\"colorsOrientation\":0,\"image\":{\"source\":\"\",\"fillMode\":2},\"hueStart\":0,\"hueEnd\":360}"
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
                            "iconAspect": "200",
                            "iconSize": "170"
                        }
                    },
                    "plugin": "com.github.rifkiaz.macosbattery"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "433",
                            "popupWidth": "525"
                        }
                    },
                    "plugin": "org.kde.plasma.clipboard"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "505",
                            "popupWidth": "360"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "sortByUsage": "true",
                            "useKbdNavigation": "true",
                            "useSymbolicIcon": "true"
                        }
                    },
                    "plugin": "io.github.vmkspv.kopypast"
                },
                {
                    "config": {
                        "/Appearance": {
                            "overrideElementsMaximized": "true",
                            "widgetButtonsAuroraeTheme": "Utterly-Round-Dark",
                            "widgetElements": "",
                            "widgetElementsDisabledMode": "Hide",
                            "widgetElementsMaximized": "windowCloseButton,windowMaximizeButton,windowMinimizeButton",
                            "windowTitleMarginsRight": "9"
                        },
                        "/Behavior": {
                            "widgetActiveTaskFilterNotMaximized": "true"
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
                        }
                    },
                    "plugin": "org.kde.plasma.konsoleprofiles"
                },
                {
                    "config": {
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "org.kde.plasma.showActivityManager"
                },
                {
                    "config": {
                    },
                    "plugin": "org.kde.plasma.trash"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "466",
                            "popupWidth": "253"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "1048",
                            "DialogWidth": "1920"
                        },
                        "/General": {
                            "uiLanguage": "en"
                        }
                    },
                    "plugin": "org.punchisoft.switchturbo"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "758",
                            "popupWidth": "809"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "alertNotificationState": "{\"required weekly test|foss public alert server|2026-10-05T11:01:00-04:00|2026-10-05T12:01:00-04:00\":{\"dismissed\":false,\"nextDueMs\":1791217025500,\"expiresMs\":1791216060000,\"shownOnce\":true,\"awarenessType\":0,\"upcomingNotified\":false}}",
                            "altitude": "12",
                            "countryCode": "US",
                            "forecastHourlyShowPrecipSum": "true",
                            "forecastHourlyShowUvIndex": "true",
                            "forecastHourlyShowVisibility": "true",
                            "forecastShowPrecipSum": "true",
                            "forecastShowUvIndex": "true",
                            "forecastShowVisibility": "true",
                            "headerShowDateTime": "true",
                            "iconGlowEnabled": "true",
                            "latitude": "38.8950982",
                            "locationName": "Washington, District of Columbia, United States",
                            "longitude": "-77.0363849",
                            "notificationSentKeys": "{\"space-today:2026-11-10\":1794345288081,\"today:2026-11-10\":1794345289268,\"uv-today:2026-11-10\":1794345289282,\"space-today:2026-11-11\":1794407911914,\"today:2026-11-11\":1794407911931,\"uv-today:2026-11-11\":1794407911947,\"today:2026-11-12\":1794537104807,\"tomorrow:2026-11-13\":1794537104819,\"uv-today:2026-11-12\":1794537104832,\"space-today:2026-11-12\":1794537105322,\"today:2026-11-13\":1794589590381,\"uv-today:2026-11-13\":1794589590412,\"space-today:2026-11-13\":1794589591431}",
                            "notificationSpaceWeatherLastDate": "2026-11-13",
                            "notificationSpaceWeatherLastKp": "0.33",
                            "notificationUvLastDate": "2026-11-13",
                            "notificationUvLastValue": "2.35",
                            "panelSimpleIconStyle": "colorful",
                            "panelSimpleLayoutType": "2",
                            "precipitationUnit": "in",
                            "pressureUnit": "inHg",
                            "simpleFontAutoSz": "16",
                            "simpleIconAutoSz": "48",
                            "simplePanelDim": "40",
                            "simplePanelIsVertical": "true",
                            "simplePanelLargeDim": "48",
                            "temperatureUnit": "F",
                            "timezone": "America/New_York",
                            "tooltipItemIcons": "temperature=1;condition=1;feelslike=1;wind=1;humidity=1;pressure=1;suntimes=1;moonphase=1;preciprate=1;precipsum=1;uvindex=1;airquality=1;pollen=1;spaceweather=1;alerts=1;snowcover=1;datetime=1",
                            "tooltipItemOrder": "temperature;wind;humidity;pressure;alerts;suntimes",
                            "widgetIconTheme": "kde",
                            "windSpeedUnit": "mph"
                        }
                    },
                    "plugin": "org.kde.plasma.advanced-weather-widget"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "110",
                            "popupWidth": "181"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "lt.nojus.gproxbattery"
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
                        }
                    },
                    "plugin": "org.kde.invent.osezer.kelam"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "375",
                            "popupWidth": "468"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "defaultCountry": "US",
                            "defaultDeviceId": "776c8eb61e664d8eb4189f759caa167e",
                            "defaultDeviceName": "tridentu2",
                            "speakerBeep": "true",
                            "speakerBeepReps": "2"
                        }
                    },
                    "plugin": "com.comexpertise.plasma.kdeconnectsms"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "468",
                            "popupWidth": "397"
                        }
                    },
                    "plugin": "io.github.bahadirdemircioglu.todoistplasma"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "272",
                            "popupWidth": "451"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "dropMode": "2",
                            "shelfPath": "~/Cloud/Shelf"
                        },
                        "/Sharing": {
                            "afterSend": "1",
                            "hideOfflineTargets": "true"
                        }
                    },
                    "plugin": "nl.decodeerheer.fileshelf"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "180",
                            "popupWidth": "325"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        }
                    },
                    "plugin": "com.nevaberry.chargelimit"
                },
                {
                    "config": {
                        "/": {
                            "popupHeight": "516",
                            "popupWidth": "217"
                        },
                        "/Apps": {
                            "appList": "[[\"systemsettings.desktop\",{\"iconName\":\"preferences-system\"}],[\"org.kde.plasma-systemmonitor.desktop\",{\"iconName\":\"org.kde.plasma.systemmonitor.cpucore\"}],[\"org.kde.kinfocenter.desktop\",{\"iconName\":\"help-about\"}],[\"org.kde.konsole.desktop\",{\"iconName\":\"utilities-terminal\"}],[\"kitty.desktop\",{\"iconName\":\"kitty\"}],[\"org.kde.discover.desktop\",{\"iconName\":\"plasmadiscover\"}],[\"org.kde.dolphin.desktop\",{\"iconName\":\"org.kde.dolphin\"}],[\"vicinae.desktop\",{\"iconName\":\"vicinae\"}]]"
                        },
                        "/ConfigDialog": {
                            "DialogHeight": "630",
                            "DialogWidth": "810"
                        },
                        "/General": {
                            "icon": "computer-log-out",
                            "showName": "false",
                            "showSett": "true"
                        }
                    },
                    "plugin": "com.dv.uswitcher"
                }
            ],
            "config": {
                "/": {
                    "formfactor": "3",
                    "immutability": "1",
                    "lastScreen": "0",
                    "wallpaperplugin": "org.kde.image"
                },
                "/Shortcuts": {
                    "global": ""
                }
            },
            "height": 4,
            "hiding": "autohide",
            "location": "right",
            "maximumLength": 32.375,
            "minimumLength": 32.375,
            "offset": 0
        }
    ],
    "serializationFormatVersion": "1"
}
;

plasma.loadSerializedLayout(layout);
