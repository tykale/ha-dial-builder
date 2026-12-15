import copy
import math
import re
from pathlib import Path

import pytest
from PIL import Image

from generator import BOARDS, SpecError, generate, glyph, menu_layout, parse, render
from generator.generate import yq

GOLDEN = Path(__file__).parent / "golden"
FIRMWARE_CORE = Path(__file__).parents[1] / "custom_components" / "dial_builder" / "firmware" / "core"


def test_kitchen_matches_golden(kitchen):
    files = render(parse(kitchen))
    for rel, golden in [
        ("kitchen-dial.yaml", "kitchen-dial.yaml"),
        ("dial_builder/kitchen-dial/navigation.yaml", "navigation.yaml"),
        ("dial_builder/kitchen-dial/frames.yaml", "frames.yaml"),
    ]:
        assert files[rel] == (GOLDEN / golden).read_text(), rel


def test_board_selects_matching_firmware_includes(kitchen):
    """The single most dangerous failure mode here: a Dial silently getting
    flashed with another board's pin/display definitions. Pin each board's
    generated device.yaml to its own firmware/core/<board>/ include paths."""
    crowpanel = render(parse(kitchen))["kitchen-dial.yaml"]
    assert "dial_builder/core/crowpanel/board.yaml" in crowpanel
    assert "dial_builder/core/crowpanel/input.yaml" in crowpanel
    assert "dial_builder/core/m5dial/" not in crowpanel

    m5 = render(parse({**kitchen, "board": "m5dial"}))["kitchen-dial.yaml"]
    assert "dial_builder/core/m5dial/board.yaml" in m5
    assert "dial_builder/core/m5dial/input.yaml" in m5
    assert "dial_builder/core/crowpanel/" not in m5


def test_four_icons_match_hand_tuned_layout():
    assert menu_layout(4) == ([(-82, -27), (-35, -79), (35, -79), (82, -27)], 56, 28)


def test_menu_layout_scales_proportionally():
    """menu_layout()'s scale param is how a round board of any diameter gets
    a correctly proportioned icon ring without hand-tuning layout math per
    board -- the whole point of the screen_size field on Board. Verified
    end to end against real esphome config for a synthetic 360px board."""
    base_points, base_size, base_label_y = menu_layout(4)
    scaled_points, scaled_size, scaled_label_y = menu_layout(4, scale=1.5)
    assert scaled_points == [(round(x * 1.5), round(y * 1.5)) for x, y in base_points]
    assert scaled_size == round(base_size * 1.5)
    # label_y has its own small fixed margins (28, 16) that also scale, so
    # it won't be an exact 1.5x of base_label_y -- just confirm it grew.
    assert scaled_label_y > base_label_y


def test_arc_widget_size_scales_with_board(kitchen):
    """The climate arc widget's pixel size is derived from board.screen_size,
    not hardcoded -- confirmed end to end against real esphome config in
    manual testing for a synthetic 360px board (348 = 232 * 360 / 240)."""
    spec = parse(kitchen)
    assert spec.board == "crowpanel"
    assert spec.screen_size == 240
    assert spec.arc_widget_size == 232


@pytest.mark.parametrize("count", range(1, 7))
def test_icons_never_overlap(count):
    points, size, _ = menu_layout(count)
    for (x1, y1), (x2, y2) in zip(points, points[1:], strict=False):
        assert math.dist((x1, y1), (x2, y2)) >= size
    assert all(y <= 0 for _, y in points)


def test_glyph():
    assert glyph("mdi:thermometer") == "\U000f050f"
    assert glyph("lamp") == "\U000f06b5"


def test_yq_escapes():
    assert yq('a"b\\c') == '"a\\"b\\\\c"'
    assert yq("\U000f050f") == '"\\U000F050F"'
    assert yq("café") == '"caf\\u00E9"'


def _app(**kw):
    return {"key": "a", "type": "light", "entity": "light.a", **kw}


@pytest.mark.parametrize(
    "change, message",
    [
        ({"name": "Kitchen Dial"}, "name"),
        ({"apps": []}, "1 to 6"),
        ({"apps": [_app(key=k) for k in "abcdefg"]}, "1 to 6"),
        ({"apps": [_app(), _app()]}, "unique"),
        ({"apps": [_app(key="menu")]}, "reserved"),
        ({"apps": [_app(key="Bad")]}, "key"),
        ({"apps": [_app(type="vacuum")]}, "type"),
        ({"apps": [_app(entity="switch.a")]}, "light entity"),
        ({"apps": [_app(colour="red")]}, "colour"),
        ({"apps": [_app(icon="mdi:not-an-icon")]}, "Unknown icon"),
        ({"apps": [{"key": "m", "type": "media", "entity": "media_player.m"}]}, "ha_url"),
        ({"apps": [_app()], "voice": {"satellite": "media_player.x"}}, "satellite"),
        ({"apps": [_app()], "secrets": {"api_key": "bad key"}}, "Secret"),
        ({"apps": [_app()], "voice": {"satellite": "assist_satellite.x", "frames": 33}}, "between 2 and 32"),
        ({"apps": [_app()], "board": "esp32-devkit"}, "board"),
    ],
)
def test_invalid_specs(change, message):
    spec = {"name": "dial", "apps": [_app()], **change}
    with pytest.raises(SpecError, match=message):
        parse(spec)


def test_defaults():
    spec = parse({"name": "dial", "apps": [_app(colour="#e8a41c")]})
    app = spec.apps[0]
    assert (app.label, app.colour, app.icon) == ("A", "0xE8A41C", "mdi:lightbulb")
    assert spec.friendly_name == "Dial"
    assert spec.board == "crowpanel"


def test_board_can_be_selected():
    assert parse({"name": "dial", "apps": [_app()], "board": "m5dial"}).board == "m5dial"


def test_names_in_capitals_can_be_turned_off():
    assert parse({"name": "dial", "apps": [_app(label="Kitchen")]}).apps[0].label == "KITCHEN"
    assert (
        parse({"name": "dial", "names_in_capitals": False, "apps": [_app(label="Kitchen")]}).apps[0].label == "Kitchen"
    )


def test_generate_is_idempotent(kitchen):
    assert generate(kitchen).changed
    assert generate(kitchen).changed == []


def test_custom_file_is_never_overwritten(kitchen, tmp_path):
    custom = tmp_path / "dial_builder" / "kitchen-dial" / "custom.yaml"
    generate(kitchen)
    custom.write_text("logger:\n  level: DEBUG\n")
    generate(kitchen)
    assert custom.read_text() == "logger:\n  level: DEBUG\n"
    custom.unlink()
    generate(kitchen)
    assert custom.exists()


def test_legacy_custom_file_is_moved(kitchen, tmp_path):
    legacy = tmp_path / "kitchen-dial-custom.yaml"
    legacy.write_text("logger:\n  level: DEBUG\n")
    generate(kitchen)
    assert not legacy.exists()
    assert (tmp_path / "dial_builder" / "kitchen-dial" / "custom.yaml").read_text() == "logger:\n  level: DEBUG\n"
    assert not list(tmp_path.glob("*-custom.yaml"))


def test_refuses_foreign_device_file(kitchen, tmp_path):
    (tmp_path / "kitchen-dial.yaml").write_text("esphome:\n  name: mine\n")
    with pytest.raises(SpecError, match="not made by Dial Builder"):
        generate(kitchen)
    generate(kitchen, force=True)


def test_app_change_only_touches_generated_files(kitchen, tmp_path):
    generate(kitchen)
    changed = copy.deepcopy(kitchen)
    changed["apps"][0]["colour"] = "0x123456"
    paths = {p.relative_to(tmp_path).as_posix() for p in generate(changed).changed}
    assert paths == {"dial_builder/kitchen-dial/navigation.yaml", "kitchen-dial.yaml"}


def _gif(path, frames=10, colour=(255, 0, 0)):
    imgs = [Image.new("RGB", (64, 64), colour) for _ in range(frames)]
    imgs[0].save(path, save_all=True, append_images=imgs[1:])
    return str(path)


def test_gif_upload_and_reset(kitchen, tmp_path):
    frames = tmp_path / "dial_builder" / "kitchen-dial" / "frames"
    kitchen["voice"]["gif"] = _gif(tmp_path / "upload.gif")
    generate(kitchen)
    assert len(list(frames.glob("voice_*.png"))) == 24
    assert Image.open(frames / "voice_00.png").getpixel((80, 80)) == (255, 0, 0)

    del kitchen["voice"]["gif"]
    assert generate(kitchen).changed == []

    kitchen["voice"]["gif"] = "default"
    generate(kitchen)
    assert not (tmp_path / "dial_builder" / "kitchen-dial" / "animation.gif").exists()
    assert Image.open(frames / "voice_00.png").getpixel((80, 80)) != (255, 0, 0)


def test_no_voice_means_no_frames(kitchen, tmp_path):
    del kitchen["voice"]
    generate(kitchen)
    assert not (tmp_path / "dial_builder" / "kitchen-dial" / "frames").exists()
    assert "apps/voice.yaml" not in (tmp_path / "kitchen-dial.yaml").read_text()


@pytest.mark.parametrize("spec_file", ["controls.yaml", "readouts.yaml"])
def test_every_type_renders(spec_file, tmp_path):
    import yaml

    raw = yaml.safe_load((Path(__file__).parent / "specs" / spec_file).read_text())
    raw["esphome_dir"] = str(tmp_path)
    files = render(parse(raw))
    device = files[f"{raw['name']}.yaml"]
    for app in raw["apps"]:
        assert f"  {app['key']}: !include" in device


def test_domains_map_to_one_type():
    from generator import APP_TYPES, DOMAIN_TYPES

    assert sum(len(m["domains"]) for m in APP_TYPES.values()) == len(DOMAIN_TYPES)
    assert DOMAIN_TYPES["input_boolean"] == "toggle"
    assert DOMAIN_TYPES["scene"] == "action"


def test_template_vars():
    def app(**kw):
        return parse({"name": "d", "apps": [kw]}).apps[0]

    assert app(key="b", type="action", entity="button.ring").template_vars == {"run_action": "button.press"}
    assert app(key="n", type="number", entity="input_number.v").template_vars["set_action"] == "input_number.set_value"
    sel = app(key="s", type="select", entity="select.mode", options=["A", "B"])
    assert sel.template_vars == {"select_action": "select.select_option", "options": ["A", "B"]}
    assert app(key="l", type="lock", entity="lock.door").holds


def test_hold_routes_only_to_locks(tmp_path):
    raw = {
        "name": "d",
        "esphome_dir": str(tmp_path),
        "apps": [
            {"key": "a", "type": "toggle", "entity": "switch.a"},
            {"key": "door", "type": "lock", "entity": "lock.door"},
        ],
    }
    nav = render(parse(raw))["dial_builder/d/navigation.yaml"]
    assert "case 2: id(door_hold).execute(); break;" in nav
    assert "a_hold" not in nav


def _initial_values(nav: str) -> dict[str, int]:
    block = nav.split("\nnumber:\n")[1].split("\nbutton:\n")[0]
    return {k: int(v) for k, v in re.findall(r"id: (\w+)\n(?:    .*\n)*?    initial_value: (\d+)", block)}


def test_screen_settings_become_entities(kitchen):
    kitchen.pop("screen")
    nav = render(parse(kitchen))["dial_builder/kitchen-dial/navigation.yaml"]
    assert _initial_values(nav) == {
        "screen_brightness": 100,
        "idle_brightness": 0,
        "dim_after": 0,
        "now_playing_after": 10,
    }
    assert "name: Wake screen" in nav
    kitchen["screen"] = {"brightness": 60, "idle_after": 30, "now_playing_after": 0}
    kitchen["apps"] = [a for a in kitchen["apps"] if a["type"] != "media"]
    nav = render(parse(kitchen))["dial_builder/kitchen-dial/navigation.yaml"]
    assert _initial_values(nav) == {"screen_brightness": 60, "idle_brightness": 0, "dim_after": 30}


def test_screen_limits(kitchen):
    for bad in (
        {"brightness": 5},
        {"idle_after": -1},
        {"brightness": 50, "idle_brightness": 60},
        {"now_playing_after": -5},
    ):
        kitchen["screen"] = bad
        with pytest.raises(SpecError):
            parse(kitchen)


def test_on_off_fan_uses_toggle_screen(kitchen):
    kitchen["apps"] = [{"key": "dry", "type": "fan", "entity": "fan.dehumidifier", "on_off": True}]
    device = render(parse(kitchen))["kitchen-dial.yaml"]
    assert "dial_builder/apps/toggle.yaml" in device and "set_action" not in device


@pytest.mark.parametrize("board_id", sorted(BOARDS))
def test_board_firmware_matches_registry(board_id):
    """A board must ship its own firmware files, and claim an encoder only if
    its input.yaml really configures one -- otherwise has_encoder is a lie
    and a Dial would silently have no (or phantom) navigation."""
    core = FIRMWARE_CORE / board_id
    assert (core / "board.yaml").is_file()
    input_yaml = (core / "input.yaml").read_text()
    assert ("platform: rotary_encoder" in input_yaml) == BOARDS[board_id].has_encoder


def test_voice_fit_keeps_frames_and_shrinks_picture():
    from generator.spec import fit_voice, voice_bytes

    frames, size = fit_voice(352_000, 24, 160)
    assert frames == 24  # smooth motion preferred over diameter
    assert size < 160 and size % 2 == 0
    assert voice_bytes(frames, size) <= 352_000
    assert voice_bytes(frames, size + 2) > 352_000  # and it is the largest that fits


def test_voice_fit_respects_floors():
    from generator.spec import fit_voice

    assert fit_voice(352_000, 6, 160) == (6, 160)  # already fits: untouched
    assert fit_voice(352_000, 24, 60) == (24, 60)  # request below the size floor: honoured
    with pytest.raises(SpecError, match="more flash"):
        fit_voice(20_000, 24, 160)  # nothing sane fits: say so, don't ship a broken build


def test_voice_is_shrunk_only_on_flash_constrained_boards(kitchen):
    s3 = parse(kitchen)
    assert (s3.voice.frames, s3.voice.size) == (24, 160)  # 16MB board: untouched
    c3 = parse({**kitchen, "board": "crowpanel-c3"})
    assert (c3.voice.frames, c3.voice.size) == (24, 84)


APPS_DIR = FIRMWARE_CORE.parent / "apps"


def test_scale_one_boards_keep_builtin_fonts(kitchen):
    """The 240px boards must not pay flash for generated fonts or change their look."""
    device = render(parse(kitchen))["kitchen-dial.yaml"]
    assert 'ui_scale: "1.0"' in device
    assert "f48: montserrat_48" in device
    assert "id: mont_" not in device


def test_larger_board_scales_layout_and_gets_real_fonts(kitchen):
    kitchen["board"] = "crowpanel-2.1"
    device = render(parse(kitchen))["kitchen-dial.yaml"]
    assert 'ui_scale: "2.0"' in device
    # LVGL's built-in Montserrat stops at 48px, so 480px boards generate their own.
    assert "f48: mont_48" in device
    assert "id: mont_48" in device
    assert "size: 96" in device
    assert "montserrat_" not in device


def test_app_pages_never_hardcode_pixel_sizes():
    """Every app page is drawn for 240px and scaled by ${ui_scale}. A bare number or a built-in
    Montserrat font would silently stay tiny on the 480px board."""
    bare = re.compile(r"^\s+(width|height|x|y|radius|size):\s*-?\d+\s*$")
    problems = []
    for path in sorted(APPS_DIR.glob("*.yaml")):
        for n, line in enumerate(path.read_text().splitlines(), 1):
            if bare.match(line) or "text_font: montserrat_" in line:
                problems.append(f"{path.name}:{n}: {line.strip()}")
    assert not problems, "\n".join(problems)


# ---- idle clock ----------------------------------------------------------------------------

CLOCK_SCREEN = {"clock": True, "idle_after": 30, "idle_brightness": 10}


def _nav(raw):
    return render(parse(raw))[f"dial_builder/{raw['name']}/navigation.yaml"]


def test_clock_is_off_by_default_and_adds_nothing(kitchen):
    nav = _nav(kitchen)
    for marker in ("clock_page", "idle_clock", "clock_tick", "dial_time", "clock_face"):
        assert marker not in nav, marker


def test_clock_on_generates_page_switch_time_and_face(kitchen, tmp_path):
    kitchen["screen"] = CLOCK_SCREEN
    nav = _nav(kitchen)
    assert "id: clock_page" in nav
    assert "id: idle_clock" in nav and "RESTORE_DEFAULT_ON" in nav
    assert "platform: homeassistant" in nav and "id: dial_time" in nav
    assert "dial_builder/kitchen-dial/clock_face.png" in nav
    # leaves the clock whenever anything wakes the screen
    assert "script.execute: clock_hide" in nav
    # it must not cover a playing track or the voice screen
    assert 'id(music_state).state == "playing"' in nav.split("id: clock_show")[1].split("id: clock_hide")[0]
    assert "id(voice_on)" in nav.split("id: clock_show")[1].split("id: clock_hide")[0]
    generate(kitchen)
    face = tmp_path / "dial_builder" / "kitchen-dial" / "clock_face.png"
    assert face.exists()
    from PIL import Image

    assert Image.open(face).size == (240, 240)


def test_clock_face_matches_the_board_screen_size(kitchen, tmp_path):
    from PIL import Image

    kitchen["board"] = "crowpanel-2.1"
    kitchen["screen"] = CLOCK_SCREEN
    generate(kitchen)
    assert Image.open(tmp_path / "dial_builder" / "kitchen-dial" / "clock_face.png").size == (480, 480)
    nav = _nav(kitchen)
    # hands scale with the screen: the second hand is 2px at 240 and 4px at 480
    assert "line_width: 4" in nav.split("id: clock_second")[1].split("line_color")[0]
    assert "const float c = 240.0;" in nav


def test_clock_seconds_hand_is_optional(kitchen):
    kitchen["screen"] = {**CLOCK_SCREEN, "clock_seconds": False}
    nav = _nav(kitchen)
    assert "id: clock_second" not in nav and "clock_second" not in nav
    assert "id: clock_minute" in nav and "id: clock_hour" in nav


def test_clock_face_is_regenerated_only_when_needed_and_removed_when_off(kitchen, tmp_path):
    face = tmp_path / "dial_builder" / "kitchen-dial" / "clock_face.png"
    kitchen["screen"] = CLOCK_SCREEN
    generate(kitchen)
    assert face.exists()
    first = face.stat().st_mtime_ns
    generate(kitchen)
    assert face.stat().st_mtime_ns == first
    kitchen["screen"] = {}
    generate(kitchen)
    assert not face.exists()


@pytest.mark.parametrize(
    ("screen", "board", "message"),
    [
        ({"clock": True, "idle_after": 0, "idle_brightness": 10}, "crowpanel", "'dim screen after'"),
        ({"clock": True, "idle_after": 30, "idle_brightness": 0}, "crowpanel", "idle brightness above 0"),
    ],
)
def test_clock_refusals_say_why(kitchen, screen, board, message):
    kitchen["screen"], kitchen["board"] = screen, board
    with pytest.raises(SpecError, match=message):
        parse(kitchen)


def test_hand_geometry_points_where_a_clock_does():
    from generator.clockface import hand_angles, hand_points

    assert hand_angles(3, 0, 0) == {"hour": 90, "minute": 0, "second": 0}
    assert hand_angles(15, 30, 0)["hour"] == 90 + 15  # 12h clock, hour hand drifts with the minutes
    (tx, ty), (px, py) = hand_points(240, 90, 0.5, 0.1)  # 3 o'clock
    assert (round(px), round(py)) == (180, 120)  # tip right of centre, level with it
    assert tx < 120 and round(ty) == 120  # tail on the other side
    _, (ux, uy) = hand_points(240, 0, 0.5)  # 12 o'clock
    assert round(ux) == 120 and uy < 120


def test_clock_face_is_a_real_face():
    from generator.clockface import draw_face

    face = draw_face(240)
    assert face.size == (240, 240)
    assert face.getpixel((120, 120)) == (0, 0, 0)  # hub area is empty: the hands are drawn by firmware
    ticks = [face.getpixel((120, y)) for y in range(2, 30)]
    assert any(sum(p) > 300 for p in ticks)  # the 12 o'clock tick/numeral is drawn


# ---- back button ---------------------------------------------------------------------------


def test_back_button_is_on_by_default_and_acts_on_touch_down(kitchen):
    nav = _nav(kitchen)
    assert "top_layer:" in nav and "id: back_btn" in nav
    assert "align: BOTTOM_MID" in nav  # in the gap the arcs leave at the bottom
    assert "id: back_icon" in nav
    press = nav.split("id: back_btn")[1].split("on_press:")[1].split("widgets:")[0]
    # touch-down, not click: the release must land on the menu so the app's tap handler ignores it
    assert "script.execute: go_home" in press
    assert "woke_touch" in press  # a touch that only wakes the screen must not navigate
    assert "on_click" not in nav.split("id: back_btn")[1]
    assert "id(app) != 0" in nav  # only visible on app pages


def test_back_button_hides_on_voice_and_clock_pages(kitchen):
    kitchen["screen"] = CLOCK_SCREEN
    nav = _nav(kitchen)
    shown = nav.split("static int shown")[1].split("if ((int) show")[0]
    assert "voice_on" in shown and "clock_on" in shown


def test_back_button_can_be_turned_off_on_a_board_with_a_knob(kitchen):
    kitchen["screen"] = {"back_button": False}
    nav = _nav(kitchen)
    for marker in ("top_layer", "back_btn", "back_icon"):
        assert marker not in nav, marker


def test_back_button_cannot_be_turned_off_without_a_knob(kitchen):
    kitchen["board"] = "crowpanel-c3"
    kitchen["screen"] = {"back_button": False}
    with pytest.raises(SpecError, match="no knob"):
        parse(kitchen)


def test_back_button_scales_with_the_screen(kitchen):
    small = _nav(kitchen)
    kitchen["board"] = "crowpanel-2.1"
    big = _nav(kitchen)
    assert "width: 44" in small and "width: 88" in big


def test_clock_and_back_button_share_one_interval_block(kitchen):
    """Two top-level `interval:` keys would be a duplicate YAML key."""
    import yaml

    kitchen["screen"] = CLOCK_SCREEN
    nav = _nav(kitchen)
    assert nav.count("\ninterval:") == 1

    class Loader(yaml.SafeLoader):
        pass

    Loader.add_multi_constructor("!", lambda loader, suffix, node: None)
    doc = yaml.load(nav, Loader=Loader)
    assert len(doc["interval"]) == 2


def test_c3_can_show_the_clock_and_it_costs_the_voice_animation_flash(kitchen):
    """Measured: the clock face is 138,388 bytes on the 4MB board, taken from the voice budget."""
    kitchen["board"] = "crowpanel-c3"
    without = parse(kitchen).voice
    kitchen["screen"] = CLOCK_SCREEN
    spec = parse(kitchen)
    assert spec.screen.clock
    assert (spec.voice.frames, spec.voice.size) != (without.frames, without.size)
    from generator.spec import BOARDS, voice_bytes

    board = BOARDS["crowpanel-c3"]
    assert voice_bytes(spec.voice.frames, spec.voice.size) <= board.voice_flash_budget - board.clock_flash_cost


# ---- touch navigation (ESP32-C3) -----------------------------------------------------------


def _c3_touch() -> str:
    return (FIRMWARE_CORE / "crowpanel-c3" / "input.yaml").read_text()


def test_c3_touch_drives_the_same_dial_turn_as_a_knob():
    src = _c3_touch()
    on_update = src.split("on_update:")[1].split("on_release:")[0]
    assert "id(dial_turn).execute(1)" in on_update and "id(dial_turn).execute(-1)" in on_update
    # one detent-sized call per step: the apps' turn scripts expect +/-1
    assert "execute(n)" not in on_update
    # menu moves on a horizontal drag, app pages on a vertical one
    assert "id(app) == 0" in on_update and "swipe_dx" in on_update and "swipe_dy" in on_update


def test_c3_touch_locks_the_axis_and_ignores_wake_and_voice_touches():
    src = _c3_touch()
    on_update = src.split("on_update:")[1].split("on_release:")[0]
    assert "swipe_axis" in on_update
    assert "woke_touch" in on_update and "voice_on" in on_update
    release = src.split("on_release:")[1].split("binary_sensor:")[0]
    # a vertical drag must never be read as a swipe-right-to-go-home
    assert "swipe_axis) != 1" in release
    # a drag must never also fire the app's tap
    assert "!id(touch_moved)" in release


def test_c3_touch_resets_drag_state_on_each_touch():
    on_touch = _c3_touch().split("on_touch:")[1].split("on_update:")[0]
    assert "swipe_axis) = 0" in on_touch and "turn_pos) = 0" in on_touch


def test_only_the_c3_input_has_touch_steps():
    for board in ("crowpanel", "m5dial", "crowpanel-2.1"):
        assert "turn_pos" not in (FIRMWARE_CORE / board / "input.yaml").read_text(), board


def test_c3_menu_drag_direction_swipe_right_is_next():
    """Clark's call on hardware: swipe right moves to the next menu item (not left)."""
    on_update = _c3_touch().split("on_update:")[1].split("on_release:")[0]
    assert "pos = id(swipe_dx) / 40;" in on_update
    assert "pos = -id(swipe_dx)" not in on_update


def test_crowpanel_led_ring_is_held_off_and_hidden_from_home_assistant():
    """Exposed, Assist's "turn on room lights" lit the ring white; and a pin left undriven flickers."""
    import yaml

    class Loader(yaml.SafeLoader):
        pass

    Loader.add_multi_constructor("!", lambda loader, suffix, node: None)
    board = yaml.load((FIRMWARE_CORE / "crowpanel" / "board.yaml").read_text(), Loader=Loader)
    ring = next(lt for lt in board["light"] if lt.get("id") == "led_ring")
    assert ring["internal"] is True  # not exported to HA, so nothing can switch it on
    assert ring["restore_mode"] == "ALWAYS_OFF"  # but the pin is still driven at boot
