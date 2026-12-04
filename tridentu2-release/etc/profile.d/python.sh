export PIPX_BIN_DIR=/usr/local/bin
alias mkvenv='python3 -m venv .venv'
alias run-venv='[ -f .venv/bin/activate ] && source .venv/bin/activate || echo "No .venv found. Run mkvenv first."'
export PIP_REQUIRE_VIRTUALENV=false
