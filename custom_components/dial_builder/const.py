from __future__ import annotations

import asyncio
from collections.abc import Mapping
from typing import Any

from homeassistant.util.hass_dict import HassKey

DOMAIN = "dial_builder"
SUBENTRY_DIAL = "dial"

CONF_APPS = "apps"
CONF_NAMES_IN_CAPITALS = "names_in_capitals"
CONF_VOICE = "voice"
CONF_SCREEN = "screen"
CONF_SECRETS = "secrets"
CONF_ESPHOME_DIR = "esphome_dir"
CONF_HA_URL = "ha_url"
CONF_SHOW_IN_SIDEBAR = "show_in_sidebar"
CONF_BOARD = "board"
# Dials created before board selection existed all ran on the CrowPanel —
# that was this fork's only hardware target. Never silently default to
# m5dial, or an existing Dial's next regenerate/save would flash it with
# the wrong board's pins.
DEFAULT_BOARD = "crowpanel"

SERVICE_GENERATE = "generate"


def names_in_capitals(options: Mapping[str, Any]) -> bool:
    return options.get(CONF_NAMES_IN_CAPITALS, options.get("uppercase", True))


GENERATE_LOCK: HassKey[asyncio.Lock] = HassKey(f"{DOMAIN}_generate_lock")
