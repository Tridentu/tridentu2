#!/bin/bash
# Begin /etc/profile.d/qt6.sh

export QT6DIR=/opt/qt6

pathappend $QT6DIR/bin              PATH
pathappend $QT6DIR/lib/pkgconfig    PKG_CONFIG_PATH

pathappend /usr/lib/plugins         QT_PLUGIN_PATH
pathappend $QT6DIR/lib/plugins      QT_PLUGIN_PATH

pathappend /usr/lib/qt6/qml         QML2_IMPORT_PATH
pathappend $QT6DIR/lib/qml          QML2_IMPORT_PATH
pathappend $QT6DIR/qml              QML2_IMPORT_PATH
pathappend /usr/lib/qml             QML2_IMPORT_PATH


export QT_QPA_PLATFORM=wayland
export QT_MEDIA_BACKEND="ffmpeg"
export XMODIFIERS=@im=fcitx
export QT_IM_MODULE=fcitx
export QT_XCB_GL_INTEGRATION=xcb_egl
QSG_RENDER_LOOP=basic
# End /etc/profile.d/qt6.sh

