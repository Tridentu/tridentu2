# Album Art Viewer Plugin for Quod Libet 4.x
#
# Displays the current track's album art in a separate resizable window.
# Window geometry (size + position) persists across sessions.
# Supports JPG, PNG, and WEBP via GdkPixbuf.
# Respects Quod Libet's Album Art preferences for embedded vs external art
# and the user's configured preferred image filename(s).
# Toggle visibility via Control → Show Album Art (Ctrl+Shift+A).
#

import os
import json

from gi.repository import Gtk, Gdk, GdkPixbuf

from quodlibet import app, config, get_user_dir
from quodlibet.plugins.events import EventPlugin


class AlbumArtViewer(EventPlugin):
    PLUGIN_ID = "album_art_viewer"
    PLUGIN_NAME = "Album Art Viewer"
    PLUGIN_DESC = (
        "Displays album art in a separate resizable window.\n"
        "Window size and position are remembered between sessions.\n"
        "Supports JPG, PNG, and WEBP image formats.\n"
        "Respects Quod Libet's Album Art preferences.\n"
        "Toggle via Control \u2192 Show Album Art (Ctrl+Shift+A)."
    )
    PLUGIN_VERSION = "1.4"

    # Extensions to try for each preferred filename base
    _IMAGE_EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp")

    def enabled(self):
        self._config_file = os.path.join(
            get_user_dir(), "plugin_album_art_viewer.json"
        )
        self._config = self._load_config()
        self._pixbuf = None
        self._scaled_cache = None
        self._scaled_size = (0, 0)
        self._visible = self._config.get("visible", True)
        self._updating_toggle = False
        self._window = None
        self._toggle_action = None
        self._action_group = None
        self._merge_id = None

        self._build_window()
        self._add_menu_item()

        # Show art for the currently playing track
        if app.player and app.player.song:
            self._update_art(app.player.song)
            if self._visible:
                self._window.show_all()
                self._window.present()
        else:
            self._window.hide()

    def disabled(self):
        self._save_config()
        self._remove_menu_item()
        if self._window:
            self._window.destroy()
            self._window = None

    def plugin_on_song_started(self, song):
        if not self._window:
            return
        if song:
            self._update_art(song)
            if self._visible:
                self._window.show_all()
        else:
            self._pixbuf = None
            self._scaled_cache = None
            self._window.hide()

    # ── Menu Item ────────────────────────────────────────────

    def _add_menu_item(self):
        try:
            self._action_group = Gtk.ActionGroup(
                name='AlbumArtViewerActions'
            )
            self._toggle_action = Gtk.ToggleAction(
                name='ToggleAlbumArtViewer',
                label='Show Album Art',
                tooltip='Toggle Album Art Viewer window',
                stock_id=None
            )
            self._toggle_action.set_active(self._visible)
            self._toggle_action.connect('toggled', self._on_menu_toggle)
            self._action_group.add_action_with_accel(
                self._toggle_action, '<Ctrl><Shift>a'
            )

            ui = app.window.ui
            ui.insert_action_group(self._action_group, -1)
            self._merge_id = ui.add_ui_from_string("""
                <ui>
                    <menubar name="Menu">
                        <menu action="Control">
                            <menuitem action="ToggleAlbumArtViewer"/>
                        </menu>
                    </menubar>
                </ui>
            """)
        except Exception as e:
            print("Album Art Viewer: Could not add menu item: %s" % e)

    def _remove_menu_item(self):
        try:
            if self._merge_id is not None:
                app.window.ui.remove_ui(self._merge_id)
                self._merge_id = None
            if self._action_group is not None:
                app.window.ui.remove_action_group(self._action_group)
                self._action_group = None
            self._toggle_action = None
        except Exception:
            pass

    def _on_menu_toggle(self, action):
        if self._updating_toggle:
            return
        self._visible = action.get_active()
        self._config["visible"] = self._visible
        if self._visible:
            if self._window:
                self._window.show_all()
                self._window.present()
        else:
            if self._window:
                self._window.hide()

    # ── Window Construction ──────────────────────────────────

    def _build_window(self):
        self._window = Gtk.Window(title="Album Art")
        self._window.set_transient_for(app.window)
        self._window.set_default_size(
            self._config.get("width", 600),
            self._config.get("height", 600),
        )
        self._window.move(
            self._config.get("x", 100),
            self._config.get("y", 100),
        )
        self._window.connect("delete-event", self._on_delete)
        self._window.connect("configure-event", self._on_configure)
        self._window.connect("map-event", self._on_map)

        self._drawing_area = Gtk.DrawingArea()
        self._drawing_area.connect("draw", self._on_draw)
        self._window.add(self._drawing_area)

    # ── Art Loading ──────────────────────────────────────────

    def _update_art(self, song):
        self._pixbuf = None
        self._scaled_cache = None

        # Primary method: use QL's built-in cover resolver
        try:
            image = song.get_primary_image()
            if image:
                data = image.file.read()
                try:
                    image.file.close()
                except Exception:
                    pass
                loader = GdkPixbuf.PixbufLoader()
                loader.write(data)
                loader.close()
                self._pixbuf = loader.get_pixbuf()
        except Exception:
            pass

        # Fallback: scan directory for cover art files
        if self._pixbuf is None:
            self._pixbuf = self._scan_for_cover(song)

        # Update window title
        artist = song.get("artist", "Unknown Artist")
        album = song.get("album", "")
        self._window.set_title(
            "\u2014 ".join(filter(None, [artist, album])) or "Album Art"
        )

        self._drawing_area.queue_draw()

    def _get_preferred_filenames(self):
        """Read the user's preferred image filename(s) from QL config,
        then build a comprehensive search list with all supported
        image extensions."""
        configured = []
        try:
            raw = config.get("albumart", "filename")
            for line in raw.split("\n"):
                name = line.strip()
                if name:
                    configured.append(name)
        except Exception:
            configured = ["folder.jpg"]

        search = []

        # Exact configured names first (highest priority)
        for name in configured:
            if name not in search:
                search.append(name)

        # Configured basenames with all extensions
        for name in configured:
            base, _ = os.path.splitext(name)
            for ext in self._IMAGE_EXTENSIONS:
                candidate = base + ext
                if candidate not in search:
                    search.append(candidate)

        # Common fallback basenames
        for base in ("folder", "cover", "front", "Folder", "Cover", "Front"):
            for ext in self._IMAGE_EXTENSIONS:
                candidate = base + ext
                if candidate not in search:
                    search.append(candidate)

        return search

    def _scan_for_cover(self, song):
        """Scan the song's directory for cover art files."""
        try:
            song_dir = os.path.dirname(song("~filename"))
        except Exception:
            return None

        for name in self._get_preferred_filenames():
            path = os.path.join(song_dir, name)
            if os.path.isfile(path):
                try:
                    return GdkPixbuf.Pixbuf.new_from_file(path)
                except Exception:
                    continue
        return None

    # ── Drawing ──────────────────────────────────────────────

    def _on_draw(self, widget, cr):
        alloc = widget.get_allocation()
        w, h = alloc.width, alloc.height

        # Black background
        cr.set_source_rgb(0, 0, 0)
        cr.paint()

        if self._pixbuf is None:
            return

        iw = self._pixbuf.get_width()
        ih = self._pixbuf.get_height()
        if iw == 0 or ih == 0:
            return

        # Scale to fit, preserving aspect ratio
        scale = min(w / iw, h / ih)
        nw = int(iw * scale)
        nh = int(ih * scale)

        # Use cached scaled pixbuf when size unchanged
        if (nw, nh) != self._scaled_size or self._scaled_cache is None:
            self._scaled_cache = self._pixbuf.scale_simple(
                nw, nh, GdkPixbuf.InterpType.BILINEAR
            )
            self._scaled_size = (nw, nh)

        # Center the image
        ox = (w - nw) / 2.0
        oy = (h - nh) / 2.0

        Gdk.cairo_set_source_pixbuf(cr, self._scaled_cache, ox, oy)
        cr.paint()

    # ── Window Events ────────────────────────────────────────

    def _on_map(self, widget, event):
        """Re-apply saved position after window is mapped, in case the
        window manager repositioned it due to the transient-for
        relationship."""
        self._window.move(
            self._config.get("x", 100),
            self._config.get("y", 100),
        )

    def _on_delete(self, widget, event):
        self._save_config()
        self._visible = False
        self._config["visible"] = False
        self._window.hide()
        # Update menu toggle without triggering handler
        if self._toggle_action:
            self._updating_toggle = True
            self._toggle_action.set_active(False)
            self._updating_toggle = False
        return True

    def _on_configure(self, widget, event):
        self._config["width"] = event.width
        self._config["height"] = event.height
        if self._window:
            x, y = self._window.get_position()
            self._config["x"] = x
            self._config["y"] = y

    # ── Config Persistence ───────────────────────────────────

    def _load_config(self):
        defaults = {
            "width": 600, "height": 600,
            "x": 100, "y": 100,
            "visible": True
        }
        if os.path.isfile(self._config_file):
            try:
                with open(self._config_file, "r") as f:
                    defaults.update(json.load(f))
            except Exception:
                pass
        return defaults

    def _save_config(self):
        try:
            with open(self._config_file, "w") as f:
                json.dump(self._config, f, indent=2)
        except Exception:
            pass
