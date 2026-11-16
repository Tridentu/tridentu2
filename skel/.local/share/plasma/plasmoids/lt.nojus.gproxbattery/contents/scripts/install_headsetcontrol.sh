#!/bin/bash

if command -v headsetcontrol >/dev/null 2>&1; then
    exit 0
fi

if command -v dnf >/dev/null 2>&1; then
    pkexec dnf install -y headsetcontrol

elif command -v apt >/dev/null 2>&1; then
    pkexec bash -c "apt update && apt install -y headsetcontrol"

elif command -v pacman >/dev/null 2>&1; then
    pkexec pacman -Sy --noconfirm headsetcontrol

elif command -v zypper >/dev/null 2>&1; then
    pkexec zypper install -y headsetcontrol

else
    pkexec sh -c 'echo "Unsupported distribution"; exit 1'
fi
