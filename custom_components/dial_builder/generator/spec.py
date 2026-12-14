from __future__ import annotations

import json
import re
from dataclasses import dataclass, field
from functools import cache
from pathlib import Path

ANIMATION = "animation.gif"


def dial_dir(esphome_dir: str | Path, name: str) -> Path:
    """Where a Dial's own files live: its includes, frames, uploaded GIF and custom.yaml."""
    return Path(esphome_dir) / "dial_builder" / name


class SpecError(ValueError):
    pass


APP_TYPES: dict[str, dict] = {
    "climate": {"domains": ["climate"], "template": "climate", "icon": "mdi:thermometer", "colour": "0x3B8EDB"},
    "light": {"domains": ["light"], "template": "light", "icon": "mdi:lightbulb", "colour": "0xE8A41C"},
    "media": {
        "domains": ["media_player"],
        "integration": "music_assistant",
        "template": "media",
        "icon": "mdi:playlist-music",
        "colour": "0x3FA34D",
    },
    "cover": {"domains": ["cover"], "template": "cover", "icon": "mdi:blinds", "colour": "0x4FC3F7"},
    "toggle": {
        "domains": ["switch", "input_boolean", "siren"],
        "template": "toggle",
        "icon": "mdi:toggle-switch",
        "colour": "0x7E57C2",
    },
    "fan": {"domains": ["fan"], "template": "level", "icon": "mdi:fan", "colour": "0x26A69A"},
    "valve": {"domains": ["valve"], "template": "level", "icon": "mdi:valve", "colour": "0x29B6F6"},
    "number": {"domains": ["number", "input_number"], "template": "value", "icon": "mdi:numeric", "colour": "0x8D6E63"},
    "humidifier": {"domains": ["humidifier"], "template": "target", "icon": "mdi:air-humidifier", "colour": "0x4DB6AC"},
    "water_heater": {
        "domains": ["water_heater"],
        "template": "target",
        "icon": "mdi:water-boiler",
        "colour": "0xEF5350",
    },
    "action": {
        "domains": ["button", "input_button", "script", "scene"],
        "template": "action",
        "icon": "mdi:gesture-tap-button",
        "colour": "0xF06292",
    },
    "select": {
        "domains": ["select", "input_select"],
        "template": "picker",
        "icon": "mdi:format-list-bulleted",
        "colour": "0x9575CD",
    },
    "sensor": {"domains": ["sensor"], "template": "readout", "icon": "mdi:gauge", "colour": "0x78909C"},
    "binary_sensor": {
        "domains": ["binary_sensor"],
        "template": "readout",
        "icon": "mdi:radiobox-marked",
        "colour": "0x90A4AE",
    },
    "lock": {"domains": ["lock"], "template": "lock", "icon": "mdi:lock", "colour": "0xFFB300", "holds": True},
}
DOMAIN_TYPES = {domain: t for t, meta in APP_TYPES.items() for domain in meta["domains"]}


@dataclass(frozen=True)
class Board:
    label: str
    # Diameter of the round display in pixels. The menu ring, icon sizes
    # and climate arc widget all scale off this relative to 240 (what
    # both CrowPanel and M5Dial happen to use) -- so a new round board
    # just needs its real diameter declared here, not hand-tuned layout
    # math. Font sizes in theme.yaml do NOT scale automatically (legibility
    # is a judgment call, not a formula) -- re-check those by eye on new
    # hardware.
    screen_size: int = 240
    # Whether this board has a physical rotary encoder to turn. Boards
    # without one need an input.yaml that drives the shared `dial_turn`
    # script from a touch gesture instead (see crowpanel/input.yaml's
    # swipe-to-go-home handler for the pattern) -- not yet implemented
    # for any board, since there's no touch-only hardware to validate it
    # against yet.
    has_encoder: bool = True
    # Flash (bytes) this board can spare for voice animation frames, or None
    # when it has room to burn (the 16MB S3 boards). Frames are stored
    # uncompressed RGB565 in firmware, and OTA needs two app slots, so on a
    # 4MB board they compete with everything else for ~1.75MB. See fit_voice().
    voice_flash_budget: int | None = None
    # Whether this board can show the idle clock. The face is a pre-rendered
    # full-screen RGB565 image (screen_size^2 * 2 bytes: 115KB at 240px, 460KB
    # at 480px).
    has_clock: bool = True
    # Flash the clock costs on a board with a voice_flash_budget; taken off that
    # budget when the clock is on, so the voice animation shrinks to make room.
    clock_flash_cost: int = 0


BOARDS: dict[str, Board] = {
    "crowpanel": Board(label="Elecrow CrowPanel 1.28in", screen_size=240, has_encoder=True),
    "m5dial": Board(label="M5Stack Dial v1.1", screen_size=240, has_encoder=True),
    "crowpanel-2.1": Board(label="Elecrow CrowPanel 2.1in Rotary (480x480)", screen_size=480, has_encoder=True),
    "crowpanel-c3": Board(
        label="Elecrow CrowPanel 1.28in ESP32-C3, touch only (untested, no menu navigation yet)",
        screen_size=240,
        has_encoder=False,
        # Measured with `esphome compile` on the full example Dial (all app
        # types + media, no voice): 1,423,088 bytes used of a 1,835,008-byte
        # OTA slot, leaving 411,920. Budget keeps ~60KB spare for growth.
        voice_flash_budget=352_000,
        # Measured on a one-light Dial: 1,311,542 bytes without the clock,
        # 1,449,930 with it (79.0% of the OTA slot), so 138,388 bytes.
        clock_flash_cost=138_400,
    ),
}
DEFAULT_BOARD = "crowpanel"
# The climate app's arc widget was hand-tuned to 232px on a 240px screen
# (4px margin each side). Scales the same way as the menu ring.
BASE_ARC_SIZE = 232
# Voice animation fitting for flash-constrained boards (see Board.voice_flash_budget).
# Measured from real compiles: a 160x160 RGB565 frame costs 51,358 bytes, i.e.
# 2*size*size plus ~158 bytes of per-image overhead (rounded up here).
VOICE_FRAME_OVERHEAD = 175
VOICE_MIN_FIT_FRAMES = 10  # never animate with fewer than this just to save flash
VOICE_MIN_FIT_SIZE = 64  # nor shrink the picture below this; fewer frames instead


def voice_bytes(frames: int, size: int) -> int:
    return frames * (2 * size * size + VOICE_FRAME_OVERHEAD)


def fit_voice(budget: int, frames: int, size: int) -> tuple[int, int]:
    """Largest voice animation that fits `budget` bytes of flash.

    Keeps the requested frame count and shrinks the picture first (smooth
    motion matters more than diameter); only when the picture would drop
    below VOICE_MIN_FIT_SIZE does it start dropping frames, never below
    VOICE_MIN_FIT_FRAMES. A request already smaller than the floors is
    honoured as asked."""
    for n in range(frames, min(frames, VOICE_MIN_FIT_FRAMES) - 1, -1):
        fit = int(((budget // n - VOICE_FRAME_OVERHEAD) // 2) ** 0.5) & ~1  # even pixel sizes
        s = min(size, fit)
        if s >= min(size, VOICE_MIN_FIT_SIZE):
            return n, s
    raise SpecError(
        f"voice: even {min(frames, VOICE_MIN_FIT_FRAMES)} frames at "
        f"{min(size, VOICE_MIN_FIT_SIZE)}px need more flash than this board can spare"
    )


RUN_ACTIONS = {
    "button": "button.press",
    "input_button": "input_button.press",
    "script": "script.turn_on",
    "scene": "scene.turn_on",
}
TARGETS = {
    "humidifier": {
        "value_attr": "humidity",
        "current_attr": "current_humidity",
        "min_attr": "min_humidity",
        "max_attr": "max_humidity",
        "step": "1.0",
        "set_action": "humidifier.set_humidity",
        "set_field": "humidity",
        "tap_action": "humidifier.toggle",
        "unit": "%",
    },
    "water_heater": {
        "value_attr": "temperature",
        "current_attr": "current_temperature",
        "min_attr": "min_temp",
        "max_attr": "max_temp",
        "step": "0.5",
        "set_action": "water_heater.set_temperature",
        "set_field": "temperature",
        "tap_action": "",
        "unit": "°",
    },
}
LEVELS = {
    "fan": {
        "attr": "percentage",
        "set_action": "fan.set_percentage",
        "set_field": "percentage",
        "toggle_action": "fan.toggle",
        "off_text": "OFF",
    },
    "valve": {
        "attr": "current_position",
        "set_action": "valve.set_valve_position",
        "set_field": "position",
        "toggle_action": "valve.toggle",
        "off_text": "SHUT",
    },
}
MAX_APPS = 6
# Montserrat sizes the app pages use (LVGL built-ins at scale 1). Keep in step with firmware/apps/*.yaml.
UI_FONT_SIZES = (14, 16, 18, 28, 40, 48)
# Printable ASCII plus the degree sign: everything the pages render, without paying for the rest.
UI_FONT_GLYPHS = "".join(chr(c) for c in range(32, 127)) + "\u00b0"
MAX_FRAMES = 32
RESERVED_KEYS = {
    "app",
    "menu",
    "voice",
    "nav",
    "swipe",
    "touch",
    "front",
    "encoder",
    "go",
    "open",
    "dial",
    "show",
    "idle",
    "entering",
    "power",
    "backlight",
    "round",
    "internal",
    "spi",
    "ui",
    "mdi",
}
NAME_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,30}$")
KEY_RE = re.compile(r"^[a-z][a-z0-9_]{0,15}$")
COLOUR_RE = re.compile(r"^(?:#|0x)([0-9a-fA-F]{6})$")
SECRET_RE = re.compile(r"^[A-Za-z0-9_]+$")


@cache
def _mdi() -> dict[str, str]:
    return json.loads((Path(__file__).parent / "mdi.json").read_text())


def icon_names() -> list[str]:
    return list(_mdi())


def glyph(icon: str) -> str:
    name = icon.removeprefix("mdi:")
    try:
        return chr(int(_mdi()[name], 16))
    except KeyError:
        raise SpecError(f"Unknown icon '{icon}'") from None


def _colour(value: str, where: str) -> str:
    m = COLOUR_RE.match(str(value))
    if not m:
        raise SpecError(f"{where}: colour must look like #RRGGBB or 0xRRGGBB, got '{value}'")
    return "0x" + m.group(1).upper()


@dataclass
class Playlist:
    name: str
    uri: str


@dataclass
class App:
    key: str
    type: str
    entity: str
    label: str
    colour: str
    icon: str
    on_mode: str = "heat"
    playlists: list[Playlist] = field(default_factory=list)
    options: list[str] = field(default_factory=list)
    unit: str = ""
    on_text: str = "ON"
    off_text: str = "OFF"
    on_off: bool = False

    @property
    def glyph(self) -> str:
        return glyph(self.icon)

    @property
    def domain(self) -> str:
        return self.entity.split(".", 1)[0]

    @property
    def template(self) -> str:
        return "toggle" if self.on_off else APP_TYPES[self.type]["template"]

    @property
    def holds(self) -> bool:
        return APP_TYPES[self.type].get("holds", False)

    @property
    def template_vars(self) -> dict:
        """Extra include vars for this app's firmware template."""
        if self.on_off:
            return {}
        match self.type:
            case "climate":
                unit = self.unit or "C"
                if unit == "F":
                    # Typical home thermostat range/step in Fahrenheit. Target
                    # value is still stored internally as a plain float and
                    # multiplied by 10 for the arc widget's integer scale,
                    # same trick as the Celsius path below.
                    step, min_temp, max_temp, initial = 1.0, 45.0, 90.0, 68.0
                else:
                    step, min_temp, max_temp, initial = 0.5, 7.0, 25.0, 19.0
                return {
                    "on_mode": self.on_mode,
                    "unit_suffix": f"°{unit}",
                    # ESPHome's substitution does native-type injection when a
                    # whole scalar is just "${name}" — confirmed via
                    # `esphome config`: passing these as Python floats broke
                    # globals.initial_value (wants a plain string) even though
                    # it's wrapped in quotes in the template. Pass as strings
                    # here (matching TARGETS' existing "step": "0.5" string
                    # convention) so the substituted value keeps string type
                    # wherever it lands inside a quoted scalar; arc_min/
                    # arc_max/arc_initial stay real ints since the LVGL arc
                    # widget's min_value/max_value fields need native numbers
                    # (same pattern already used for those two, unaffected).
                    "step": str(step),
                    "min_temp": str(min_temp),
                    "max_temp": str(max_temp),
                    "initial": str(initial),
                    "arc_min": round(min_temp * 10),
                    "arc_max": round(max_temp * 10),
                    "arc_initial": round(initial * 10),
                }
            case "media":
                return {"playlists": [{"name": p.name, "uri": p.uri} for p in self.playlists]}
            case "fan" | "valve":
                return LEVELS[self.type]
            case "number":
                return {"set_action": f"{self.domain}.set_value", "unit": self.unit}
            case "humidifier" | "water_heater":
                return TARGETS[self.type]
            case "action":
                return {"run_action": RUN_ACTIONS[self.domain]}
            case "select":
                return {"select_action": f"{self.domain}.select_option", "options": self.options}
            case "sensor" | "binary_sensor":
                return {"unit": self.unit, "on_text": self.on_text, "off_text": self.off_text}
        return {}


@dataclass
class Voice:
    satellite: str
    colour: str = "0x4FC3F7"
    frames: int = 24
    size: int = 160
    gif: str | None = None


@dataclass
class Screen:
    brightness: int = 100
    idle_after: int = 0
    idle_brightness: int = 0
    now_playing_after: int = 10
    # Show an analog clock once the screen times out (needs idle_after > 0 and
    # idle_brightness > 0, otherwise it would never appear or be invisible).
    clock: bool = False
    clock_seconds: bool = True
    # A back chevron on every app page. Touch is the only way back on a board
    # with no encoder (besides swipe-right), so those boards cannot turn it off.
    back_button: bool = True


def _screen(raw: dict) -> Screen:
    screen = Screen(
        brightness=int(raw.get("brightness", 100)),
        idle_after=int(raw.get("idle_after", 0)),
        idle_brightness=int(raw.get("idle_brightness", 0)),
        now_playing_after=int(raw.get("now_playing_after", 10)),
        clock=bool(raw.get("clock", False)),
        clock_seconds=bool(raw.get("clock_seconds", True)),
        back_button=bool(raw.get("back_button", True)),
    )
    if not 10 <= screen.brightness <= 100:
        raise SpecError("screen: brightness must be between 10 and 100")
    if not 0 <= screen.idle_after <= 3600:
        raise SpecError("screen: idle_after must be between 0 and 3600 seconds")
    if not 0 <= screen.idle_brightness <= screen.brightness:
        raise SpecError("screen: idle_brightness must be between 0 and brightness")
    if not 0 <= screen.now_playing_after <= 3600:
        raise SpecError("screen: now_playing_after must be between 0 and 3600 seconds")
    if screen.clock and screen.idle_after == 0:
        raise SpecError(
            "screen: the idle clock needs a 'dim screen after' time above 0, otherwise the screen never idles"
        )
    if screen.clock and screen.idle_brightness == 0:
        raise SpecError("screen: the idle clock needs an idle brightness above 0, otherwise it would be invisible")
    return screen


@dataclass
class Spec:
    name: str
    friendly_name: str
    esphome_dir: Path
    apps: list[App]
    board: str = DEFAULT_BOARD
    voice: Voice | None = None
    screen: Screen = field(default_factory=Screen)
    ha_url: str | None = None
    art_size: int = 160
    wifi_ssid_secret: str = "wifi_ssid"
    wifi_password_secret: str = "wifi_password"
    api_key_secret: str = "api_key"

    @property
    def media(self) -> App | None:
        return next((a for a in self.apps if a.type == "media"), None)

    @property
    def screen_size(self) -> int:
        return BOARDS.get(self.board, BOARDS[DEFAULT_BOARD]).screen_size

    @property
    def arc_widget_size(self) -> int:
        return round(BASE_ARC_SIZE * self.screen_size / 240)

    @property
    def ui_scale(self) -> float:
        """How much bigger this board's screen is than the 240px the layouts were drawn for."""
        return self.screen_size / 240

    @property
    def ui_fonts(self) -> list[tuple[int, int]]:
        """(built-in Montserrat size, size to generate) pairs, only for boards that need larger text.

        LVGL's built-in Montserrat stops at 48px, so a 480px panel needs real fonts. Scale-1 boards
        return nothing and keep the built-ins, so they cost no extra flash.
        """
        if self.ui_scale == 1:
            return []
        return [(n, round(n * self.ui_scale)) for n in UI_FONT_SIZES]


def _app(raw: dict, i: int, capitals: bool) -> App:
    where = f"apps[{i}]"
    t = raw.get("type")
    if t not in APP_TYPES:
        raise SpecError(f"{where}: type must be one of {', '.join(APP_TYPES)}")
    meta = APP_TYPES[t]
    key = raw.get("key", "")
    if not KEY_RE.match(key) or key in RESERVED_KEYS:
        raise SpecError(f"{where}: key '{key}' must be lowercase letters, digits or _ (max 16) and not reserved")
    entity = raw.get("entity", "")
    if "." not in entity or entity.split(".", 1)[0] not in meta["domains"]:
        raise SpecError(f"{where}: entity must be a {' or '.join(meta['domains'])} entity, got '{entity}'")
    label = str(raw.get("label") or key.replace("_", " "))
    app = App(
        key=key,
        type=t,
        entity=entity,
        label=label.upper() if capitals else label,
        colour=_colour(raw.get("colour", meta["colour"]), where),
        icon=raw.get("icon", meta["icon"]),
        on_mode=raw.get("on_mode", "heat"),
        playlists=[Playlist(str(p["name"]), str(p["uri"])) for p in raw.get("playlists", [])],
        options=[str(o) for o in raw.get("options", [])],
        unit=str(raw.get("unit", "")),
        on_text=str(raw.get("on_text", "ON")),
        off_text=str(raw.get("off_text", "OFF")),
        on_off=bool(raw.get("on_off", False)),
    )
    if t == "climate" and app.unit and app.unit not in ("C", "F"):
        raise SpecError(f"{where}: climate unit must be 'C' or 'F', got '{app.unit}'")
    glyph(app.icon)
    return app


def parse(raw: dict) -> Spec:
    name = raw.get("name", "")
    if not NAME_RE.match(name):
        raise SpecError(f"name '{name}' must be lowercase letters, digits or - (max 31)")
    board = raw.get("board") or DEFAULT_BOARD
    if board not in BOARDS:
        raise SpecError(f"board must be one of {', '.join(BOARDS)}, got '{board}'")
    capitals = bool(raw.get("names_in_capitals", True))
    apps = [_app(a, i, capitals) for i, a in enumerate(raw.get("apps", []))]
    if not 1 <= len(apps) <= MAX_APPS:
        raise SpecError(f"A Dial needs 1 to {MAX_APPS} apps, got {len(apps)}")
    keys = [a.key for a in apps]
    if len(set(keys)) != len(keys):
        raise SpecError("App keys must be unique")

    voice = None
    if v := raw.get("voice"):
        if not str(v.get("satellite", "")).startswith("assist_satellite."):
            raise SpecError("voice: satellite must be an assist_satellite entity")
        voice = Voice(
            satellite=v["satellite"],
            colour=_colour(v.get("colour", "0x4FC3F7"), "voice"),
            frames=int(v.get("frames", 24)),
            size=int(v.get("size", 160)),
            gif=v.get("gif"),
        )
        if not 2 <= voice.frames <= MAX_FRAMES:
            raise SpecError(f"voice: frames must be between 2 and {MAX_FRAMES}")
        if (budget := BOARDS[board].voice_flash_budget) is not None:
            if _screen(raw.get("screen") or {}).clock:
                budget -= BOARDS[board].clock_flash_cost
            voice.frames, voice.size = fit_voice(budget, voice.frames, voice.size)

    secrets = raw.get("secrets", {})
    spec = Spec(
        name=name,
        friendly_name=raw.get("friendly_name") or name.replace("-", " ").title(),
        esphome_dir=Path(raw.get("esphome_dir", "/config/esphome")),
        apps=apps,
        board=board,
        voice=voice,
        screen=_screen(raw.get("screen") or {}),
        ha_url=(raw.get("ha_url") or "").rstrip("/") or None,
        art_size=int(raw.get("art_size", 160)),
        wifi_ssid_secret=secrets.get("wifi_ssid", "wifi_ssid"),
        wifi_password_secret=secrets.get("wifi_password", "wifi_password"),
        api_key_secret=secrets.get("api_key", "api_key"),
    )
    if not spec.screen.back_button and not BOARDS[board].has_encoder:
        raise SpecError(
            f"screen: {BOARDS[board].label} has no knob, so the on-screen back button "
            "is its way home and cannot be turned off"
        )
    if spec.screen.clock and not BOARDS[board].has_clock:
        raise SpecError(
            f"screen: {BOARDS[board].label} cannot show an idle clock (not enough spare flash for the clock face)"
        )
    for s in (spec.wifi_ssid_secret, spec.wifi_password_secret, spec.api_key_secret):
        if not SECRET_RE.match(s):
            raise SpecError(f"Secret name '{s}' may only contain letters, digits and _")
    if spec.media and not spec.ha_url:
        raise SpecError("ha_url is required for media apps (album art is fetched from Home Assistant)")
    return spec
