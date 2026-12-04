export RUBYOPT="-W:no-deprecated -W:no-experimental"
# Direct bundle configurations out of the home root and into proper caching specs
export BUNDLE_USER_CACHE="${XDG_CACHE_HOME:-$HOME/.cache}/bundle"
export BUNDLE_USER_CONFIG="${XDG_CONFIG_HOME:-$HOME/.config}/bundle"
export BUNDLE_USER_PLUGIN="${XDG_DATA_HOME:-$HOME/.local/share}/bundle"
export GEM_USER_INSTALL=true
