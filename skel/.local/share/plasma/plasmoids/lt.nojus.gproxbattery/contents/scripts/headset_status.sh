#!/bin/bash

if command -v headsetcontrol >/dev/null 2>&1; then
    echo "HEADSETCONTROL=YES"
else
    echo "HEADSETCONTROL=NO"
fi

# ----------------------------------------------------
# 1. Bluetooth
# ----------------------------------------------------

BT_DEVICE=$(bluetoothctl devices Connected | grep -i "Device" | head -n1)

if [ -n "$BT_DEVICE" ]; then
MAC=$(echo "$BT_DEVICE" | awk '{print $2}')
    NAME="${BT_DEVICE#Device $MAC }"

    UPOWER_PATH="/org/freedesktop/UPower/devices/headset_dev_${MAC//:/_}"

    BATTERY=$(upower -i "$UPOWER_PATH" 2>/dev/null | awk '/percentage:/ {gsub("%","",$2); print $2}')

    echo "DEVICE=$NAME"
    echo "CONNECTION=Bluetooth"
    echo "STATE=CONNECTED"

    if [ -n "$BATTERY" ]; then
        echo "BATTERY=$BATTERY"
    fi

    exit 0
fi

# ----------------------------------------------------
# 2. Logitech / headsetcontrol
# ----------------------------------------------------

OUTPUT=$(headsetcontrol -b 2>/dev/null)

if echo "$OUTPUT" | grep -q "Found"; then

    DEVICE=$(echo "$OUTPUT" | sed -n 's/^Found \(.*\) (.*/\1/p')
    STATUS=$(echo "$OUTPUT" | grep "Status:" | awk '{print $2}')
    LEVEL=$(echo "$OUTPUT" | grep "Level:" | awk '{print $2}' | tr -d '%')

    echo "DEVICE=$DEVICE"

    if [ "$STATUS" = "BATTERY_AVAILABLE" ]; then
    echo "CONNECTION=2.4 GHz"
    echo "STATE=CONNECTED"
    echo "BATTERY=$LEVEL"

elif [ "$STATUS" = "BATTERY_CHARGING" ]; then
    echo "CONNECTION=USB"
    echo "STATE=CHARGING"
    echo "BATTERY=$LEVEL"

else
     echo "CONNECTION=Offline"   
     echo "STATE=OFFLINE"
fi
    exit 0
fi

# ----------------------------------------------------
# 3. Nieko nerasta
# ----------------------------------------------------

echo "DEVICE=No headset connected"
