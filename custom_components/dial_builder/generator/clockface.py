"""The idle clock: a pre-rendered analog face, plus the hand geometry the firmware draws over it.

The face (ticks, numerals) never changes, so it ships as one full-screen RGB565 image and the
firmware only moves three line widgets each second. Everything is sized from the board's
screen_size, so a bigger panel gets a proportionally bigger face.
"""

from __future__ import annotations

import hashlib
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# Bump when the drawing below changes, so stale faces are regenerated.
FACE_VERSION = 1

INK = 0xF2E6B8  # the UI's label colour
ACCENT = 0xE8642C  # second hand and hub
BASE = 240  # all widths below are in pixels on a 240px screen and scale with the board
SS = 4  # supersampling factor for smooth edges

# length and tail are fractions of the radius; width is pixels at 240px.
HANDS = {
    "hour": {"length": 0.50, "tail": 0.08, "width": 6},
    "minute": {"length": 0.84, "tail": 0.10, "width": 4},
    "second": {"length": 0.90, "tail": 0.16, "width": 2},
}
HUB_RADIUS = 5


def _rgb(colour: int) -> tuple[int, int, int]:
    return (colour >> 16) & 255, (colour >> 8) & 255, colour & 255


def draw_face(size: int) -> Image.Image:
    big = size * SS
    img = Image.new("RGB", (big, big), (0, 0, 0))
    d = ImageDraw.Draw(img)
    ink = _rgb(INK)
    c = r = big / 2
    k = size / BASE

    ring = max(2, round(2 * k * SS))
    d.ellipse([c - r * 0.985, c - r * 0.985, c + r * 0.985, c + r * 0.985], outline=ink, width=ring)

    for i in range(60):
        a = math.radians(i * 6)
        dx, dy = math.sin(a), -math.cos(a)
        hour = i % 5 == 0
        outer, inner = r * 0.94, r * (0.84 if hour else 0.90)
        width = max(1, round((3.2 if hour else 1.2) * k * SS))
        d.line([(c + dx * inner, c + dy * inner), (c + dx * outer, c + dy * outer)], fill=ink, width=width)

    try:
        font = ImageFont.load_default(size=round(26 * k * SS))
    except (TypeError, OSError):  # Pillow without FreeType: ticks only, still a readable clock
        font = None
    if font:
        for n in range(1, 13):
            a = math.radians(n * 30)
            d.text((c + math.sin(a) * r * 0.70, c - math.cos(a) * r * 0.70), str(n), fill=ink, font=font, anchor="mm")

    return img.resize((size, size), Image.Resampling.LANCZOS)


def hand_points(size: int, angle_deg: float, length: float, tail: float = 0.0) -> list[tuple[float, float]]:
    """Tail end then tip of a hand. Angle 0 is 12 o'clock, clockwise. Mirrors the firmware's maths."""
    c = r = size / 2
    a = math.radians(angle_deg)
    dx, dy = math.sin(a), -math.cos(a)
    return [(c - dx * tail * r, c - dy * tail * r), (c + dx * length * r, c + dy * length * r)]


def hand_angles(hour: int, minute: int, second: int) -> dict[str, float]:
    return {"hour": (hour % 12) * 30 + minute * 0.5, "minute": minute * 6 + second * 0.1, "second": second * 6.0}


def preview(size: int, hour: int, minute: int, second: int) -> Image.Image:
    """The face with hands drawn the way the firmware draws them (for tests and docs)."""
    big = draw_face(size).resize((size * SS, size * SS), Image.Resampling.LANCZOS)
    d = ImageDraw.Draw(big)
    k = size / BASE
    angles = hand_angles(hour, minute, second)
    for name, h in HANDS.items():
        colour = _rgb(ACCENT if name == "second" else INK)
        pts = [(x * SS, y * SS) for x, y in hand_points(size, angles[name], h["length"], h["tail"])]
        width = max(1, round(h["width"] * k * SS))
        d.line(pts, fill=colour, width=width)
        for x, y in pts:
            d.ellipse([x - width / 2, y - width / 2, x + width / 2, y + width / 2], fill=colour)
    hub = HUB_RADIUS * k * SS
    centre = size * SS / 2
    d.ellipse([centre - hub, centre - hub, centre + hub, centre + hub], fill=_rgb(ACCENT))
    return big.resize((size, size), Image.Resampling.LANCZOS)


def write_clock_face(directory: Path, size: int) -> list[Path]:
    """Write clock_face.png into the Dial's folder. Returns the files that changed."""
    png = directory / "clock_face.png"
    stamp = directory / "clock_face.stamp"
    want = hashlib.sha256(f"{FACE_VERSION}:{size}".encode()).hexdigest()
    if png.exists() and stamp.exists() and stamp.read_text() == want:
        return []
    directory.mkdir(parents=True, exist_ok=True)
    draw_face(size).save(png)
    stamp.write_text(want)
    return [png, stamp]


def remove_clock_face(directory: Path) -> list[Path]:
    """Delete a face left over from when the clock was on."""
    gone = [p for p in (directory / "clock_face.png", directory / "clock_face.stamp") if p.exists()]
    for p in gone:
        p.unlink()
    return gone
