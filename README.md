# Better Wall Dashboard

![Better Wall Dashboard — a full-screen dashboard for the tablet on the wall](images/header.png)

A Home Assistant integration that puts a full-screen dashboard for wall tablets into the sidebar.

It is not a Lovelace dashboard. It is one React app that Home Assistant serves as a panel and
hands its own connection to, so there is no stack of custom cards to re-render on every state
change, no grid measured before it has a size, and no card-mod reaching through five shadow
roots. The layout scales to the screen it is on: a 7″ tablet, a 1280×800 wall panel and a 4K
monitor draw the same dashboard at their own size, and every tile on it stays square.

Everything is configured from your desk, as an admin, in its own **Wall Dashboard Editor** —
a separate, admin-only sidebar entry with a live preview at your tablet's size — and stored
inside Home Assistant. The tablet on the wall just shows it, and redraws the moment you save.

## What is on it

### The sidebar

Top to bottom, each block drawn only once it is configured:

- **Clock and date**, in your locale — digital, with or without seconds, or analog. Hold it for
  three seconds to get Home Assistant's own sidebar back in kiosk mode.
- **Status icons** that appear only while their mode is on — absence, guests, night, anything you
  pick — and the **Wi-Fi symbol**, which shows the tablet's own signal strength and opens the
  **guest Wi-Fi QR code**.
- **Temperature and humidity** of the room the tablet hangs in, each with a day of history drawn
  the way [mini-graph-card] draws it. Tap either for the detailed history.
- **People** and where they are: home, away, or the zone they are in.
- **Open windows and doors**, counted, red when any are open; if you like, shown only while
  something is open. Tap for the list — everything, or only what is open. A sensor counts as
  open whenever it does not say `closed` (or `off`), so a door sensor that reports `tilted` or
  `ajar` counts too, and the list says which.
- **Batteries**: every battery Home Assistant knows of, found by itself, so one added tomorrow
  shows too. Counted when they run low (at a threshold you set), red then; if you like, shown
  only while one is. Tap for the list, the emptiest first — or only those running out. Leave out
  the ones you do not care about, such as a phone's.
- **Travel time to work**, from the Google Travel Time sensor, with the route on a map to a work
  location of your choice (a zone or an address).
- **Quick actions**: up to six toggles for modes like night or guests, each shown only while its
  **rules** hold — an entity's state or value, a time of day, day or night, someone home or not.
- **Upcoming events** from your Home Assistant calendars, for as many days as you choose.
- **Weather** with an animated icon, the temperature from your own outdoor sensor, and the
  forecast behind a tap — with pressure, the moon's phase drawn as it is tonight (with Home
  Assistant's Moon integration) and nearby lightning (with [Blitzortung]).
- **Notifications** with an unread count, filtered by id prefix if you like.
- **Settings**: system statistics with their graphs, up to twelve **actions** — restarting Home
  Assistant, letting devices join the Zigbee network, any button, script or scene, the risky ones
  asking for a second tap; a switch shows whether it is on and can say something different in
  each state — and a **reload** that fetches a new version past the app's cache. For an admin
  looking at the dashboard in Home Assistant, also: open the editor, hide or show Home Assistant's
  sidebar in this tab only, and full screen. A dot on the settings button says a new version is
  ready and the dashboard wants reloading.

### The pages

The pages to the right swipe sideways — with a finger on the tablet, or by dragging with the
mouse on a PC. Each page is a grid of up to four sections — 75/25 across and 50/50 down by
default — and each section has a header (icon, name, up to two readings, each with an icon of
its own if you like; a moment such as a phone's next alarm reads as *In 18 hours*) over a grid of
tiles. Every 1×1 tile on the dashboard is the same size and a bigger tile is a whole multiple of
it, so everything lines up.

### The tiles

Picked from a library in the editor; each offers only the entities it can work with.

- **Entity button** — switches, toggles, runs or presses one thing. A **double tap on a light**
  opens it up close: on and off, brightness, colour and white in one tall control, colour presets
  (hidden per tile if you like), and each lamp of a group on its own row.
- **Sensor with graph** — a reading with its last day; a tap shows the history.
- **Cover** — where a blind stands, with up, stop and down (stop only while it moves, if your
  cover reports that), up to four favourite positions, and its position to drag on a double tap.
- **Better Lighting room** — where [Better Lighting] is installed: switched by its icon, how it is
  lit and why (presence, night, by hand or automatically, the countdown to switching off), a
  brightness bar in the room's own colour, its scenes a step either way or all a tap away, back to
  adaptive in one press, and one extra button of your choice.
- **Adaptive Cover Pro** — a cover [Adaptive Cover Pro] steers: signs of what is steering it
  (auto, solar tracking, cloudy, climate, a hand's hold with its end time and a press to give it
  back; the sun not on the window yet, so nothing needed doing). A double tap opens the details:
  target and position, the cover's controls and presets, its switches, each step of its decision,
  the window and the sun on a sky compass, today's plan and the last day as charts to touch for
  their values, and the activity log.
- **Intercom** — where [Fermax Blue] is installed, given the intercom's camera: the last visitor's
  picture behind it, or the camera live while it wakes and streams (or neither, per tile), when it
  last rang, and a button per door — opened on a second tap, so a brush against the tablet lets
  nobody in. A ring opens the details by itself (unless switched off per tile); so does a tap. The
  details wake the camera as they open and show it as large as they go, with the next camera in its
  corner while it streams — and, once the intercom has let it sleep again, the button to wake it in
  that corner instead. The doors sit under the picture; under them *do not disturb*, F1 and the
  concierge (a second tap again), and Wi-Fi and connection — F1, the concierge, Wi-Fi and connection
  each left out per tile or bar button if you like. When it last rang and was last opened are in the
  header, once. Talking back is not in it: that needs a microphone over HTTPS; the Fermax Blue README
  shows how with the WebRTC card.
- **Dishwasher**, **washing machine** and **dryer** — where Home Connect's local integration
  ([Home Connect Local]) is installed, given the appliance's operation state: the appliance drawn as
  itself — a built-in dishwasher with its display and status light (and the spot it shines on the
  floor while it runs), a front loader whose drum turns in water or warmth — the time left on its
  display, how far through the run it is, the door drawn open when it is, and a badge when salt,
  rinse aid or i-DOS run low or it warns of anything. Its name and state under it (*1:15 left*,
  *Starts at 03:00*, *Done*) in a 1×1 tile; bigger, the program and its phase, when it is done and
  a progress bar beside it. A tap opens the details: the run, power, the program to choose, start,
  pause, resume and stop (on a second tap), the options for the next run (half load, prewash…),
  its supplies, temperature, spin and drying target, the energy and water it expects, and its
  warnings by name.

  **Behind a smart plug** — an appliance that is not smart itself, whose runs [WashData] learns
  from the plug's power: given WashData's state sensor, the same tile shows whether it runs, the
  program WashData takes it for, its phase, how far it is and the time left; while WashData is
  still recognising the program *Running for 0:47* instead, and once done *Done at 15:45*. Its
  details draw this run's power over the curve WashData expects of the program, with the
  program's phases under it, how far it is and when it should end, and give how long it has run,
  the power now, the energy WashData expects it to use, the last run and how many runs it has
  recorded; while none runs, the last run over the curve it was matched to. Nothing on the wall
  switches the plug: cut mid-run, the appliance would stop.
- **Music Assistant** — where [Music Assistant] is installed, given a player to start with: what
  plays, as the media tile has it — the art behind, the player it plays on and its volume, the
  track and its controls. A tap opens the details: what plays with its controls and volume,
  **party mode** with its join code right there and, while a party runs, karaoke and the Party
  dashboard on each of Music Assistant's displays; the **player to play on** — any of Music Assistant's own, also those it
  does not show Home Assistant, remembered by the tablet, with a button to move what plays there;
  the **queue** of that player — what plays and what comes next, with thumbnails and lengths: a tap
  plays from that song on, and a song not yet with the player can be played next or taken out; it
  opens first when something plays — and the **library**: playlists, albums, artists, tracks and
  radio as covers to play with a tap or add to the queue, and a search through the library and its
  providers. Covers Music Assistant
  serves from its own address come through Home Assistant, so they show on a dashboard opened over
  HTTPS or from outside the house too. A bottom-bar button can open the same details straight away.
  While party mode is on, its **join code** is on the tile too.
- **Party mode** — Music Assistant's party mode as a tile of its own: a tap starts the party, the
  join code then fills the tile for guests to scan straight off the wall, and another tap ends it;
  a double tap shows the code large, with karaoke and the Party dashboard on the TV while the party
  runs. Started from
  the dashboard, the party goes on Music Assistant's displays by itself — its own Party dashboard,
  which leaves what plays alone — and comes off them when it ends. If you like, the tile is there
  only while Music Assistant plays something (or a party is on).
- **Media player** — see [below](#the-media-player-tile).

A device that cannot be reached says so — *unavailable* or *unknown* — rather than passing for off.
A tap gives the button pressed a little bounce, and a tile that is on wears a shine in its own
colour. Hover anything with more to say for a tooltip.

### The media player tile

What plays, with its album art behind it: the title over the artist and source — named and stated
as every other tile is, off its name over *Off* — where it is in the track,
previous / play / next, a **power button** for the device of your choice, an **extra button** of
your own if you like (the room's automatic lighting, say), and the **volume** of the device of your
choice — in dB for a Denon receiver. It shows whichever of its players has the most
going on, so the streaming box that plays wins over the receiver it plays through. A tap switches it
on or off; its controls can be left out while it is off.

A **double tap** opens the whole system on one screen, with its own power button at the top:

- **Sources** along the top: what plays now — tapped, the receiver's inputs to switch to — and presets that switch to another — a receiver's
  input, an app on an Android TV box (picked from a list of the usual apps, each with its icon —
  the brand's own logo where [custom-brand-icons] or [Simple Icons] is installed),
  an app or input of an LG TV (it lists its installed ones itself), or a script or scene.
- **Audio**: the sound mode — where the receiver gives only the source's channels (*3/4/.1*), the
  speakers they land on in your room (*7.4*) — the source's channels (*7.1*), decoder, input signal
  and sample rate where the receiver reports them (hidden while it is off); the **volume** with quieter, mute and
  louder; **night mode**; and a **remote** for what is being watched — the streaming box, or the
  TV on one of its own apps (Android TV Remote, LG webOS) — found by itself, gone while all is off.
- **Video**, where the receiver reports it: the signal in and out (*4K · 60 Hz*), HDR (*Dolby
  Vision*, *HDR10*, *HLG*), colour format (*YCbCr 4:2:2*) and colour depth (*12 bit*) — each once
  where in and out agree, *in → out* where the receiver changes it. The tile wears the HDR as a badge.
- **The room in 3D**: your speakers — any layout from 2.0 to 9.4.6, with front wides on stands
  for nine at ear height — where they stand, each aimed at the seat, lit while the receiver plays
  through it: Atmos, DTS:X and the upmixers fill them all, stereo the front pair, a plain decoder
  the source's own channels. The height speakers hang high on the wall or sit round in the
  ceiling, facing down — front and rear chosen on their own. A subwoofer whose outlet, or the
  receiver's own subwoofer output, is switched off is drawn switched off; with the receiver off,
  every speaker is. Optionally with an L-shaped or straight sofa, a listener on it — lying down
  asleep while everything is off, if you like — no walls, and turned, panned and zoomed by hand.
  The screen lights up with the TV: what is playing, or a picture of your own, at the size and
  fill you choose (whole, cropped to fill, or stretched).
- **More**: your extra button, and further buttons and dropdowns of your own — the receiver's
  display brightness, its sound mode — that the tile itself leaves out, each shown only while what
  it belongs to is on, if you like.
- **Devices and outlets**: the TV and the box with their power and what they show (*4K HDR*,
  *HDMI 3*, the app by its name — *Netflix*, not `com.netflix.ninja`) — a TV's inputs in a dropdown
  beside its power, if you like — and the outlets to switch, such as the subwoofers'.
- **The player** along the foot: the track to drag, shuffle, repeat, previous, play, next, stop —
  play centred under the track, or, with no track to show, in the very middle of the details
  where there is room.

### The rest

- **The button bar** along the bottom: up to five buttons, each opening a popup of tiles — or,
  where Fermax Blue is installed, an intercom's own details straight away, opened by a ring too
  unless switched off, leaving out what you choose as the tile does — or, where Music Assistant is
  installed, Music Assistant's details for a player of your choice, as its tile opens them.
- **The background** is a picture — the built-in one, your own, or one from the media library —
  or a plain colour, darkened and blurred as you like.
- **Your own icon sets work everywhere** — the Hue icons ([hass-hue-icons]), [custom-brand-icons]
  and any other set installed as a dashboard resource: the dashboard loads those sets itself, so
  `hue:` and the like show on a tablet opened straight on it, not only after a Lovelace dashboard.
- **It looks after itself on the wall.** While Home Assistant restarts it says so and reconnects
  by itself; a tab left in the background comes back as it was; and should anything fail to draw,
  it says so and reloads by itself a moment later.

## Several tablets, several dashboards

Make as many dashboards as you have tablets. Each has its own sidebar (its room's sensors, its
own Wi-Fi signal sensor), its own pages and its own buttons. Then, per Home Assistant user:

| Setting | What it does |
| --- | --- |
| **Dashboard** | Which dashboard that user sees. Give each tablet its own user. |
| **Kiosk** | Hides Home Assistant's sidebar while the dashboard is open, for a true full screen. Hold the clock for three seconds to get the sidebar back. |
| **Opens on start** | Makes the dashboard that user's start page, so a tablet that reboots lands on it. (Home Assistant's own profile picker cannot choose a custom panel; this sets the same setting directly.) |

All three live in the editor's **Users** tab.

## Installation

### HACS

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/Sweezy98/ha-better-wall-dashboard`
   as an **Integration**.
2. Install **Better Wall Dashboard**, then restart Home Assistant.
3. **Settings → Devices & services → Add integration → Better Wall Dashboard.**

**Wall Dashboard** now appears in the sidebar for every user, and **Wall Dashboard Editor** for
admins.

### Manually

Copy `custom_components/better_wall_dashboard` into your Home Assistant's
`config/custom_components/`, restart, and add the integration as above. The folder already
contains the built dashboard; there is nothing to build.

Requires Home Assistant **2026.3** or newer.

## Setting it up

Open **Wall Dashboard Editor** from the sidebar. Pick a dashboard at the top, or make a new one;
the right half shows it as a chosen tablet would — 10″, 11″, 12″, Full HD, a 7″ panel, in
landscape or portrait — updating as you type. Nothing reaches the tablets until you **Save**.

- **General** — name, how long a popup stays open untouched (or for good), whether Home
  Assistant's own messages ("… is starting") are hidden while the dashboard shows, background image
  (e.g. `/local/wall.jpg`), how much to darken and blur it.
- **Sidebar** — the entities for each block. Anything left empty simply is not drawn.
- **Pages** — sections, their size in cells, their header readings, and their tiles. **Add tile**
  opens a picker of every tile type there is, each with what it is for. Popups opened in the
  preview open inside it, at the tablet's size.
- **Buttons** — the bottom bar and what each opens: a popup of tiles, or an intercom.
- **Users** — which dashboard each person sees, kiosk mode, start page.
- **JSON** — the whole dashboard as stored, for copying between dashboards or bulk edits.

Save, and every tablet showing that dashboard updates immediately.

### Where the sidebar's data comes from

| Block | Entity |
| --- | --- |
| Wi-Fi signal | The companion app's *Wi-Fi signal strength* sensor on the tablet (`sensor.<tablet>_wifi_signal_strength`). |
| Guest Wi-Fi code | The [UniFi] integration's QR-code image entity for the network — or type the network name and password, and the code is drawn for you. |
| Room climate | Any temperature and humidity sensors. |
| Travel time | A [Google Travel Time] sensor. For the map, paste a Google Maps embed URL (Share → Embed a map) or add an API key with the **Maps Embed API** enabled. |
| Calendar | Any `calendar.*` entities. |
| Weather | A `weather.*` entity for the condition and forecast, and optionally your own outdoor temperature sensor. |
| Notifications | Home Assistant's persistent notifications. An automation that runs `persistent_notification.create` shows up here; set an id prefix (e.g. `wall_`) to show only yours. |
| Batteries | Found by themselves: every sensor of device class *battery* (a percentage) and every binary sensor of that class (on when low). |
| Actions | Buttons, scripts, scenes, automations (triggered, not toggled) and switches. A restart is a script calling `homeassistant.restart`; Zigbee pairing is Zigbee2MQTT's *permit join* switch or a ZHA script. |

### Setting up the media player tile

An example: a receiver the sound goes through, a streaming box (Android TV / NVIDIA Shield) and a
TV, all on HDMI-CEC.

| Setting | What to choose |
| --- | --- |
| **Entity** | The receiver's media player — its volume, sound mode and its own streams (Tidal Connect, Bluetooth, HEOS). |
| **Further players** | The box's Google Cast player first (it knows the title and the art), then its Android TV Remote player, then the TV. The tile shows whichever has the most going on. |
| **No album art from** | Any of them, the main player too, whose picture is not to be shown — one that keeps sending its last cover while idle, say. |
| **Power button switches** | The box's Android TV Remote player: switching it on wakes the receiver and the TV by CEC. |
| **Volume of** | The receiver. |
| **Source presets** | *Choose an input* on the receiver for its own sources; *Open an app* on the box's Android TV Remote player with the app's package (`com.plexapp.android`, `com.google.android.youtube.tv`); *Choose an input* on the TV for its own apps. |
| **Devices** | The TV and the box, each with a sensor for what it shows if you have one, and — for a player with inputs — a dropdown of them. |
| **Outlets** | The subwoofers' switches, each ticked for the subwoofers it powers — so they are drawn switched off when they are. |
| **Night mode** | A script or switch that sets the receiver's night settings and turns the subwoofers off. |
| **TV switched on** | The TV's media player, so the room's screen lights with it. |
| **Subwoofer output** | Found by itself with the Denon HACS integration (its *Subwoofer* switch); otherwise any switch. |
| **Speakers in the room** | Your layout (e.g. 7 at ear height, 4 subwoofers, 4 height speakers), how the heights are mounted, and your sofa. |

For a Denon or Marantz receiver, Home Assistant's own [Denon AVR] integration gives the volume in
dB and the sound mode, which is enough for Atmos, DTS:X, the upmixers and stereo. Which speakers a
plain Dolby Digital or DTS source plays on needs its channels, which the [Denon AVR (HACS)]
integration adds as sensors — the tile finds them on the receiver by itself, on its *Speakers*
device too. With that integration the receiver also says what it passes through for the picture:
the video signal, HDR, colour format and depth. (It reports which speakers play as well, but that
report proved wrong on a real receiver, so the room reads them from the sound mode as before.)

### Music Assistant's party mode

Party mode is Music Assistant's **Party** plugin: add it under Music Assistant's *Settings →
Providers → Plugins*. The dashboard reads the join link from Music Assistant through Home
Assistant's own Music Assistant integration — nothing to enter — and shows the code within a few
seconds of guest access being switched on, there or in Music Assistant itself.

Switching it **from the tablet** needs one thing more: Home Assistant's connection to Music
Assistant is a service account that may not change Music Assistant's settings. Create a long-lived
token for a Music Assistant administrator (in Music Assistant, under your profile) and enter it in
*Settings → Devices & services → Better Wall Dashboard → Configure*. It stays in Home Assistant and
is never sent to a tablet. Anyone at a tablet can then switch party mode and karaoke, as anyone
there can start the music.

On a TV, the party is Music Assistant's own **Party dashboard**, shown on a *Dashboard display* —
a Chromecast running Music Assistant's receiver, say, which Home Assistant lists as a media player
of the *TV* class (Music Assistant 2.10 or later). It is a screen of its own: showing it stops
nothing that plays.

### Privacy

Nothing about your house is in this repository or in the dashboard's code. The configuration —
entities, the guest network's name and password, a Maps key — is stored in your Home Assistant
(`.storage/better_wall_dashboard`) and sent to the dashboard over Home Assistant's own
authenticated connection. Anyone who can open the dashboard can see what it shows, including the
guest Wi-Fi password in its popup; that is the point of it, but keep it in mind for the Maps key.

## Updating

Update through HACS and reload the integration. A tablet already on the wall keeps running the
version it loaded; open **settings** on it and tap **Reload the dashboard**. It fetches the new
version past the app's cache without throwing away the rest of Home Assistant's.

## Development

The integration is Python under `custom_components/better_wall_dashboard/`. The dashboard is a
React + TypeScript + Vite app under [`frontend/`](frontend), built with [ha-component-kit] and
styled-components.

```bash
# backend
uv venv --python 3.14 .venv
uv pip install --python .venv/bin/python homeassistant pytest-homeassistant-custom-component home-assistant-frontend ruff
.venv/bin/python -m pytest tests

# frontend
cd frontend
nvm use && npm ci
cp .env.example .env                          # your Home Assistant's URL
cp .env.development.example .env.development  # a long-lived access token
npm run dev      # the dashboard against your Home Assistant, with hot reload (/#editor: the editor)
npm run check    # prettier, eslint, tsc, vitest
npm run build    # into custom_components/better_wall_dashboard/frontend
npm run deploy   # copy the integration to your Home Assistant over SSH
```

The dev server needs the integration installed on the Home Assistant it talks to, because the
dashboard's configuration lives there.

HACS copies files and runs nothing, so **the build is committed**, inside the integration. CI
rebuilds it and fails if the result differs from what is committed. `.env` files are never
committed; a test fails if a token, an instance URL or an entity id from one particular house
ever appears in a tracked file.

The brand images and the header above are HTML in [`images/`](images), rendered by
`scripts/make_brand_images.sh`.

## Credits

- The design follows Jimmy Landry's [HA-Tablet-Dashboard-Config], and borrows its look from [Bubble Card] and
  [mini-graph-card] — the graph here is a port of mini-graph-card's own algorithm.
- Animated weather icons: [Meteocons] by Bas Milius (MIT).
- Built on [ha-component-kit] by Shannon Hochkins.
- Sibling of [Better Lighting].

## License

MIT

[mini-graph-card]: https://github.com/kalkih/mini-graph-card
[Bubble Card]: https://github.com/Clooos/Bubble-Card
[HA-Tablet-Dashboard-Config]: https://github.com/jimmy-landry/HA-Tablet-Dashboard-Config
[ha-component-kit]: https://github.com/shannonhochkins/ha-component-kit
[Meteocons]: https://github.com/basmilius/weather-icons
[UniFi]: https://www.home-assistant.io/integrations/unifi/
[Google Travel Time]: https://www.home-assistant.io/integrations/google_travel_time/
[Better Lighting]: https://github.com/Sweezy98/ha-better-lighting
[Adaptive Cover Pro]: https://github.com/jrhubott/adaptive-cover-pro
[Fermax Blue]: https://github.com/bvis/fermax-blue-hass
[Blitzortung]: https://github.com/mrk-its/homeassistant-blitzortung
[Simple Icons]: https://github.com/vigonotion/hass-simpleicons
[custom-brand-icons]: https://github.com/elax46/custom-brand-icons
[hass-hue-icons]: https://github.com/arallsopp/hass-hue-icons
[Denon AVR]: https://www.home-assistant.io/integrations/denonavr/
[Denon AVR (HACS)]: https://github.com/LaserGuruGuy/denon_avr
[Home Connect Local]: https://github.com/chris-mc1/homeconnect_local_hass
[WashData]: https://github.com/3dg1luk43/ha_washdata
[Music Assistant]: https://www.home-assistant.io/integrations/music_assistant/
