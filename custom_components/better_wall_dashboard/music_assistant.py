"""Music Assistant's party mode, and pictures to cast, for the dashboard.

Music Assistant's Party plugin lets guests add songs by scanning a QR code.
The join link behind that code comes from Music Assistant's own API, which a
browser cannot reach with Home Assistant's login -- but Home Assistant's
Music Assistant integration holds a connected client, and asks for us.

Reading works with that client. Switching guest access does not: Music
Assistant gives Home Assistant's integration a service account, which may not
change a provider's settings. So switching takes a token of a Music Assistant
administrator, entered in this integration's options and kept in Home
Assistant -- never sent to a tablet. With it, the backend connects to Music
Assistant on its own for the one change.

A wall tablet logs in as an ordinary user, and switching party mode is
something done at the party, not at a desk: like a service call, it is open
to every user. It changes the Party plugin's guest access and nothing else.

Pictures Music Assistant names by its own address (`http://<ip>:8095/...`)
cannot be loaded by a dashboard served over HTTPS or from outside the house:
the tablet asks for signed links to a proxy here instead.

To show the code on a TV, the tablet draws it and hands it here; it is served
from a route behind Home Assistant's login, which a Chromecast reaches through
the signed link Home Assistant's cast integration makes for it.
"""

from __future__ import annotations

import asyncio
import base64
import binascii
import secrets
from datetime import timedelta
from typing import Any, Final
from urllib.parse import quote

import aiohttp
import voluptuous as vol
from aiohttp import web
from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.components.http.auth import async_sign_path
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .const import CONF_MA_TOKEN, DOMAIN

MUSIC_ASSISTANT: Final = "music_assistant"
# Music Assistant's Party plugin, and its switch for guests joining by code.
PARTY_DOMAIN: Final = "party"
PARTY_GUEST_ACCESS: Final = "enable_guest_access"

CAST_URL: Final = f"/api/{DOMAIN}/cast"
CAST_KEY: Final = f"{DOMAIN}_cast_images"
# A picture is a QR code on a dark card: a few hundred kilobytes at most.
MAX_CAST_BYTES: Final = 3 * 1024 * 1024
# The newest few, so a TV that reloads its picture still finds it.
MAX_CAST_IMAGES: Final = 4

IMAGE_URL: Final = f"/api/{DOMAIN}/image"
# A cover, at most: a page of a library asks for a few dozen.
MAX_IMAGE_BYTES: Final = 8 * 1024 * 1024
MAX_IMAGES_PER_CALL: Final = 200
IMAGE_LINK_LIFETIME: Final = timedelta(hours=12)


@callback
def async_register(hass: HomeAssistant) -> None:
    """The commands and the route, once per run."""
    for handler in (
        websocket_party,
        websocket_set_party,
        websocket_cast_image,
        websocket_images,
    ):
        websocket_api.async_register_command(hass, handler)
    if CAST_KEY not in hass.data:
        hass.data[CAST_KEY] = {}
        hass.http.register_view(CastImageView(hass))
        hass.http.register_view(ImageProxyView(hass))


def _entry(hass: HomeAssistant, entity_id: str) -> ConfigEntry | None:
    """The Music Assistant entry a player belongs to; the only one, failing that."""
    entry_id = None
    if entity := er.async_get(hass).async_get(entity_id):
        entry_id = entity.config_entry_id
    entries = hass.config_entries.async_loaded_entries(MUSIC_ASSISTANT)
    entry = next((item for item in entries if item.entry_id == entry_id), None)
    if entry is None and len(entries) == 1:
        entry = entries[0]
    return entry


def _client(hass: HomeAssistant, entity_id: str) -> Any | None:
    """The Music Assistant client behind a player, or None.

    Home Assistant's integration keeps it as `runtime_data.mass` on its entry.
    Not public API, so read leniently: a change there costs the party, not
    the dashboard.
    """
    entry = _entry(hass, entity_id)
    return getattr(getattr(entry, "runtime_data", None), "mass", None)


async def _party_instance(mass: Any) -> str | None:
    """The Party plugin's instance, where it is set up and enabled."""
    try:
        configs = await mass.send_command(
            "config/providers", provider_domain=PARTY_DOMAIN
        )
    except Exception:  # any refusal means no party, not an error
        return None
    for config in configs or []:
        if isinstance(config, dict) and config.get("enabled", True):
            return config.get("instance_id")
    return None


async def party_state(mass: Any | None) -> dict[str, Any]:
    """Whether a party can be had, whether guests can join, and the link they join by.

    Music Assistant answers no link while guest access is off, so the link
    is the answer to both.
    """
    if mass is None:
        return {"available": False, "enabled": False, "url": None}
    if not await _party_instance(mass):
        return {"available": False, "enabled": False, "url": None}
    try:
        url = await mass.send_command("party/url")
    except Exception:  # the plugin still loading, say
        url = None
    return {
        "available": True,
        "enabled": isinstance(url, str) and bool(url),
        "url": url if isinstance(url, str) and url else None,
    }


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/party",
        vol.Required("entity_id"): str,
    }
)
@websocket_api.async_response
async def websocket_party(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Party mode as it is, for the Music Assistant behind a player.

    With the entry's id, which its library and search services are called with.
    """
    entry = _entry(hass, msg["entity_id"])
    state = await party_state(_client(hass, msg["entity_id"]))
    connection.send_result(
        msg["id"], {**state, "entry_id": entry.entry_id if entry else None}
    )


def _admin_token(hass: HomeAssistant) -> str:
    """The Music Assistant administrator's token from this integration's options."""
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return str(entry.options.get(CONF_MA_TOKEN) or "").strip()
    return ""


async def _save_as_admin(
    hass: HomeAssistant, url: str, token: str, instance: str, enabled: bool
) -> None:
    """Switch guest access on a connection of our own, as the administrator.

    Home Assistant's integration depends on Music Assistant's client, so it is
    there wherever Music Assistant is; imported here so its absence costs only
    this.
    """
    from music_assistant_client import MusicAssistantClient

    async with MusicAssistantClient(
        url, async_get_clientsession(hass), token=token
    ) as client:
        await client.send_command(
            "config/providers/save",
            provider_domain=PARTY_DOMAIN,
            values={PARTY_GUEST_ACCESS: enabled},
            instance_id=instance,
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/set_party",
        vol.Required("entity_id"): str,
        vol.Required("enabled"): bool,
    }
)
@websocket_api.async_response
async def websocket_set_party(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Let guests join, or stop them: the Party plugin's guest access."""
    entry = _entry(hass, msg["entity_id"])
    mass = _client(hass, msg["entity_id"])
    instance = await _party_instance(mass) if mass else None
    if not entry or not instance:
        connection.send_error(
            msg["id"], "no_party", "Music Assistant has no Party plugin"
        )
        return
    token = _admin_token(hass)
    if not token:
        connection.send_error(
            msg["id"],
            "needs_token",
            "Switching party mode needs a Music Assistant administrator's token "
            "in Better Wall Dashboard's options",
        )
        return
    try:
        await _save_as_admin(hass, entry.data["url"], token, instance, msg["enabled"])
    except Exception as err:  # reported, not raised: a wrong token, say
        connection.send_error(msg["id"], "failed", str(err) or type(err).__name__)
        return
    # Saving reloads the plugin: its link comes back once it has.
    state = await party_state(mass)
    for _ in range(10):
        if state["enabled"] == msg["enabled"]:
            break
        await asyncio.sleep(0.5)
        state = await party_state(mass)
    connection.send_result(msg["id"], state)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/music_assistant/images",
        vol.Required("urls"): [str],
    }
)
@callback
def websocket_images(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Signed links, through the proxy, for pictures the tablet cannot load itself.

    Signed for this user's own login, so a link works in an <img>, which sends
    no header, and only for as long as the login and a few hours allow.
    """
    links: dict[str, str] = {}
    for url in msg["urls"][:MAX_IMAGES_PER_CALL]:
        if url.startswith(("http://", "https://")):
            links[url] = async_sign_path(
                hass,
                f"{IMAGE_URL}?url={quote(url, safe='')}",
                IMAGE_LINK_LIFETIME,
                refresh_token_id=connection.refresh_token_id,
            )
    connection.send_result(msg["id"], links)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/cast_image",
        vol.Required("image"): str,
    }
)
@callback
def websocket_cast_image(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Keep a PNG the tablet drew, and answer the path to cast it from."""
    try:
        data = base64.b64decode(msg["image"], validate=True)
    except binascii.Error, ValueError:
        connection.send_error(msg["id"], "invalid", "Not base64")
        return
    if len(data) > MAX_CAST_BYTES or not data.startswith(b"\x89PNG\r\n\x1a\n"):
        connection.send_error(msg["id"], "invalid", "Not a PNG, or too large")
        return
    images: dict[str, bytes] = hass.data.setdefault(CAST_KEY, {})
    token = secrets.token_hex(16)
    images[token] = data
    while len(images) > MAX_CAST_IMAGES:
        images.pop(next(iter(images)))
    connection.send_result(msg["id"], {"path": f"{CAST_URL}/{token}.png"})


class CastImageView(HomeAssistantView):
    """A picture kept for a TV, behind Home Assistant's login.

    A cast device is given a signed link to it: Home Assistant's media player
    signs a path of its own before it hands it over.
    """

    url = f"{CAST_URL}/{{token}}.png"
    name = f"api:{DOMAIN}:cast"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def get(self, request: web.Request, token: str) -> web.Response:
        data = self._hass.data.get(CAST_KEY, {}).get(token)
        if data is None:
            return web.Response(status=404)
        return web.Response(
            body=data, content_type="image/png", headers={"Cache-Control": "no-store"}
        )


class ImageProxyView(HomeAssistantView):
    """A picture fetched for the tablet, by a link this integration signed.

    Only images are passed on, and only so large: the signature already says
    an authenticated user asked for this very address.
    """

    url = IMAGE_URL
    name = f"api:{DOMAIN}:image"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass

    async def get(self, request: web.Request) -> web.Response:
        url = request.query.get("url", "")
        if not url.startswith(("http://", "https://")):
            return web.Response(status=400)
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                url, timeout=aiohttp.ClientTimeout(total=15)
            ) as upstream:
                kind = upstream.headers.get("Content-Type", "")
                if upstream.status != 200 or not kind.startswith("image/"):
                    return web.Response(status=502)
                body = await upstream.content.read(MAX_IMAGE_BYTES + 1)
        except aiohttp.ClientError, TimeoutError:
            return web.Response(status=502)
        if len(body) > MAX_IMAGE_BYTES:
            return web.Response(status=502)
        return web.Response(
            body=body,
            content_type=kind.split(";")[0],
            headers={"Cache-Control": "private, max-age=86400"},
        )
