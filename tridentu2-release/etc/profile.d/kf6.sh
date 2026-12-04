#!/bin/bash
# Begin /etc/profile.d/kf6.sh

export KF6_PREFIX=/usr

# End /etc/profile.d/kf6.sh
export MOZ_ENABLE_WAYLAND=1

if [ -n $WAYLAND_DISPLAY ]; then
    export GTK_MODULES="appmenu-gtk-module"
fi
