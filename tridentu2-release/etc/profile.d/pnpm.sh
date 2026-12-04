# Set a unique global installation directory per user inside their home folder
export PNPM_HOME="$HOME/.local/share/pnpm"

# Append the user's pnpm binary directory to their PATH
if [[ ":$PATH:" != *":$PNPM_HOME:"* ]]; then
  export PATH="$PNPM_HOME:$PATH"
fi
