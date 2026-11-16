#!/usr/bin/env bash
# generate_actions_list.sh -- list components and action unique-names (Plasma 6)
# Categories are inferred by naming convention:
#   - script:    net_local_*_desktop → user-created Custom Shortcuts
#   - app:       *_desktop (but not net_local_*) → application/global shortcuts
#   - system:    everything else → KWin/Plasma/system services
set -euo pipefail

# --- Colors (ANSI escapes) ---
RED="\033[0;31m"
GREEN="\033[0;32m"
YELLOW="\033[1;33m"
BLUE="\033[0;34m"
MAGENTA="\033[0;35m"
CYAN="\033[0;36m"
BOLD="\033[1m"
DIM="\033[2m"
RESET="\033[0m"

# --- Flags ---
ONLY_SCRIPT=false
ONLY_APP=false
ONLY_SYSTEM=false
ONLY_COMPONENT=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --only-script)   ONLY_SCRIPT=true ;;
    --only-app)      ONLY_APP=true ;;
    --only-system)   ONLY_SYSTEM=true ;;
    --only-component)
      shift
      ONLY_COMPONENT="${1:-}"
      if [[ -z "$ONLY_COMPONENT" ]]; then
        echo "Error: --only-component requires a component name" >&2
        exit 1
      fi
      ;;
    *) echo "Unknown option: $1" >&2; exit 1 ;;
  esac
  shift
done

# Pick qdbus binary
QDBUS="$(command -v qdbus6 || command -v qdbus || command -v qdbus5 || true)"
if [ -z "$QDBUS" ]; then
  printf "${RED}Error:${RESET} no qdbus executable found.\n" >&2
  exit 1
fi

# Get object paths
paths="$($QDBUS org.kde.kglobalaccel)"
if ! echo "$paths" | grep -q '^/component/'; then
  printf "${RED}Error:${RESET} no /component/* objects found. Is org.kde.kglobalaccel running?\n" >&2
  printf "Output of '$QDBUS org.kde.kglobalaccel':\n$paths\n"
  exit 1
fi

# --- Informational banner ---
printf "${YELLOW}${BOLD}======================================================================\n"
printf " Custom Screen Edge Actions - Action Enumerator\n"
printf "======================================================================${RESET}\n\n"

printf "${CYAN}Usage:${RESET}\n"

printf "  ${BOLD}./generate_actions_list.sh${RESET}                       → show all shortcuts\n"
printf "  ${BOLD}./generate_actions_list.sh --only-script${RESET}         → show only user scripts/commands\n"
printf "  ${BOLD}./generate_actions_list.sh --only-app${RESET}            → show only application shortcuts\n"
printf "  ${BOLD}./generate_actions_list.sh --only-system${RESET}         → show only system shortcuts\n"
printf "  ${BOLD}./generate_actions_list.sh --only-component kwin${RESET} → show only kwin actions\n\n"

printf "${CYAN}How to use the output:${RESET}\n"
printf " 1. Find a component  (e.g. ${BLUE}org_kde_krunner_desktop${RESET})\n"
printf " 2. Pick one action   (e.g. ${GREEN}_launch${RESET})\n"
printf " 3. Enter them in the KWin Script settings.\n\n"
printf " 4. Open the KWin Script settings for ${MAGENTA}Custom Screen Edge/Corner Actions${RESET}.\n"
printf " 5. Choose an edge/corner, enter:\n"
printf "    Component: ${BLUE}org_kde_krunner_desktop${RESET}\n"
printf "    Action:    ${GREEN}_launch${RESET}\n"
printf " 6. Apply and test by triggering the configured edge.\n\n"

printf "${MAGENTA}Tip:${RESET}\n"
printf " - You can create your own ${GREEN}Global Shortcuts${RESET} in ${GREEN}System Settings${RESET}\n"
printf "   → Shortcuts → Custom Shortcuts → Command/URL.\n"
printf "   They will show up here as ${YELLOW}script${RESET} entries.\n\n"

printf "${YELLOW}${BOLD}======================================================================${RESET}\n\n"

printf "${CYAN}Listing global shortcut actions...${RESET}\n\n"

# Iterate over component objects
echo "$paths" | while IFS= read -r line; do
  case "$line" in
    /component/*)
      [ "$line" = "/component" ] && continue
      comp="$line"
      compname="${comp#/component/}"

      # Filter by component if requested
      if [[ -n "$ONLY_COMPONENT" && "${compname,,}" != "${ONLY_COMPONENT,,}" ]]; then
        continue
      fi

      actions="$($QDBUS org.kde.kglobalaccel "$comp" org.kde.kglobalaccel.Component.shortcutNames 2>/dev/null || true)"
      [ -z "$actions" ] && continue

      # Category classification
      if [[ "$compname" == net_local_*_desktop ]]; then
        color="$YELLOW"; category="script"
      elif [[ "$compname" == *_desktop ]]; then
        color="$MAGENTA"; category="app"
      else
        color="$BLUE"; category="system"
      fi

      # Skip if filtered
      if $ONLY_SCRIPT && [[ "$category" != "script" ]]; then continue; fi
      if $ONLY_APP    && [[ "$category" != "app"    ]]; then continue; fi
      if $ONLY_SYSTEM && [[ "$category" != "system" ]]; then continue; fi

      # Pretty name
      pretty="$($QDBUS org.kde.kglobalaccel "$comp" org.kde.kglobalaccel.Component.friendlyName 2>/dev/null || true)"
      [ -z "$pretty" ] && pretty="(none)"

      printf "${color}## Component: ${BOLD}%s${RESET}\n" "$compname"
      printf "${color}## PrettyName: %s${RESET}\n" "$pretty"
      printf "${DIM}-------------------------------------${RESET}\n"
      while IFS= read -r act; do
        [ -z "$act" ] && continue
        printf "${GREEN}%s${RESET}\n" "$act"
      done <<< "$actions"
      printf "\n"
      ;;
  esac
done

printf "${GREEN}✅ Action list printed to terminal.${RESET}\n"
