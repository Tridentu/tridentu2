#!/usr/bin/python3
import os
from pathlib import Path
import sys

# Paths
home = os.environ.get("HOME")
template_path = Path(f"{home}/.config/user-places.xbel.j2")
output_path = Path(f"{home}/.local/share/user-places.xbel")

print(template_path, output_path)

# Only run if template exists and output does not (prevents overwriting user changes)
if template_path.exists() and not output_path.exists():
    output_path.parent.mkdir(parents=True, exist_ok=True)

    # Read Jinja template manually to avoid external jinja2 dependency if needed,
    # or use standard python string replacement if keeping it dependency-free:
    template_content = template_path.read_text()
    rendered_content = template_content.replace("{{ homeDir }}", home)

    output_path.write_text(rendered_content)
else:
    print("One of the files is missing. Exiting...")
    sys.exit(1)
