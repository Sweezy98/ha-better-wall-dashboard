"""Music Assistant's party mode, and pictures kept for a TV."""

from __future__ import annotations

import base64
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.better_wall_dashboard import music_assistant
from custom_components.better_wall_dashboard.const import DOMAIN

PNG = b"\x89PNG\r\n\x1a\n" + b"\x00" * 32


class FakeMass:
    """Music Assistant as its client answers: a Party plugin, guest access off."""

    def __init__(self, party: bool = True) -> None:
        self.party = party
        self.guests = False
        self.saved: list[dict[str, Any]] = []

    async def send_command(self, command: str, **kwargs: Any) -> Any:
        if command == "config/providers":
            assert kwargs == {"provider_domain": "party"}
            return [{"instance_id": "party--1", "enabled": True}] if self.party else []
        if command == "party/url":
            if not self.party:
                raise RuntimeError("Invalid command")
            return "http://ma:8095/?join=CODE" if self.guests else None
        if command == "config/providers/save":
            self.saved.append(kwargs)
            self.guests = kwargs["values"]["enable_guest_access"]
            return {}
        raise AssertionError(command)


async def _setup(hass: HomeAssistant, monkeypatch, mass: Any | None) -> None:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="Better Wall Dashboard", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    monkeypatch.setattr(music_assistant, "_client", lambda _hass, _entity: mass)


async def test_party_mode_is_read_and_switched(
    hass, hass_ws_client, monkeypatch
) -> None:
    """Guests join by the link Music Assistant answers once guest access is on."""
    mass = FakeMass()
    await _setup(hass, monkeypatch, mass)
    client = await hass_ws_client(hass)

    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/party", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["success"], result
    assert result["result"] == {
        "available": True,
        "enabled": False,
        "url": None,
        "entry_id": None,
    }

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert result["success"], result
    assert result["result"]["enabled"] is True
    assert result["result"]["url"] == "http://ma:8095/?join=CODE"
    # Guest access and nothing else.
    assert mass.saved == [
        {
            "provider_domain": "party",
            "values": {"enable_guest_access": True},
            "instance_id": "party--1",
        }
    ]


async def test_no_party_without_the_plugin(hass, hass_ws_client, monkeypatch) -> None:
    await _setup(hass, monkeypatch, FakeMass(party=False))
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/party", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["result"]["available"] is False

    await client.send_json_auto_id(
        {
            "type": f"{DOMAIN}/music_assistant/set_party",
            "entity_id": "media_player.x",
            "enabled": True,
        }
    )
    result = await client.receive_json()
    assert not result["success"]
    assert result["error"]["code"] == "no_party"


async def test_no_party_without_music_assistant(
    hass, hass_ws_client, monkeypatch
) -> None:
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/music_assistant/party", "entity_id": "media_player.x"}
    )
    result = await client.receive_json()
    assert result["result"]["available"] is False


async def test_a_picture_for_the_tv_is_kept_behind_the_login(
    hass, hass_ws_client, hass_client, hass_client_no_auth, monkeypatch
) -> None:
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    await client.send_json_auto_id(
        {"type": f"{DOMAIN}/cast_image", "image": base64.b64encode(PNG).decode()}
    )
    result = await client.receive_json()
    assert result["success"], result
    path = result["result"]["path"]
    assert path.startswith(f"/api/{DOMAIN}/cast/") and path.endswith(".png")

    response = await (await hass_client()).get(path)
    assert response.status == 200
    assert await response.read() == PNG
    assert response.headers["Content-Type"] == "image/png"

    # Without a login, or a signed link, nothing.
    response = await (await hass_client_no_auth()).get(path)
    assert response.status == 401


async def test_only_a_png_is_kept(hass, hass_ws_client, monkeypatch) -> None:
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    for image in ("not base64!", base64.b64encode(b"GIF89a").decode()):
        await client.send_json_auto_id({"type": f"{DOMAIN}/cast_image", "image": image})
        result = await client.receive_json()
        assert not result["success"]


async def test_only_the_newest_pictures_are_kept(
    hass, hass_ws_client, monkeypatch
) -> None:
    await _setup(hass, monkeypatch, None)
    client = await hass_ws_client(hass)
    for _ in range(music_assistant.MAX_CAST_IMAGES + 3):
        await client.send_json_auto_id(
            {"type": f"{DOMAIN}/cast_image", "image": base64.b64encode(PNG).decode()}
        )
        assert (await client.receive_json())["success"]
    assert len(hass.data[music_assistant.CAST_KEY]) == music_assistant.MAX_CAST_IMAGES
