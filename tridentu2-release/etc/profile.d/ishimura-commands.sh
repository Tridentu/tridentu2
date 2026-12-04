#!/bin/bash
# Clear out cache and sync up with the Ishimura distribution trees
alias ishimura-sync="apt-get update"

# List out packages explicitly deployed through your custom components
alias ishimura-list="dpkg-query -l | grep -E 'core-kernel|core-userspace'"

# Instantly review broken dependencies across your active toolchains
alias ishimura-verify="apt-get check"

# Force-repair dependency breaks and half-installed packages natively
alias ishimura-repair="apt-get install -f"

# Clean out old package cache and orphan configuration residues
alias ishimura-purge="apt-get autoremove --purge"

# Discover exactly which package owns a specific broken file on your drive
# Example usage: ishimura-who-owns /usr/bin/bash
ishimura-who-owns() {
    dpkg -S "$1"
}
