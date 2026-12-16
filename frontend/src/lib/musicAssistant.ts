/**
 * Music Assistant, as Home Assistant's integration offers it: its players are
 * media players of the `music_assistant` platform, its library and search
 * answer through `music_assistant.get_library` and `music_assistant.search`,
 * and `music_assistant.play_media` plays an item by its URI.
 *
 * Pure, so the rules test without Home Assistant.
 */

export const MUSIC_ASSISTANT = 'music_assistant';

/** What the library is browsed by, in the order its tabs show. */
export const LIBRARY_KINDS = ['playlist', 'album', 'artist', 'track', 'radio'] as const;
export type LibraryKind = (typeof LIBRARY_KINDS)[number];

export interface MusicItem {
  uri: string;
  name: string;
  kind: string;
  /** Who made it: the artists, joined. */
  by: string;
  image?: string;
  favorite: boolean;
}

const text = (value: unknown): string => (typeof value === 'string' ? value : '');

/** An item of Music Assistant's, read leniently: what it is, its name, by whom, its picture. */
export function musicItem(raw: unknown, fallbackKind = ''): MusicItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const uri = text(item.uri);
  const name = text(item.name);
  if (!uri || !name) return null;
  const artists = Array.isArray(item.artists) ? item.artists : [];
  const by = artists
    .map(artist => (artist && typeof artist === 'object' ? text((artist as Record<string, unknown>).name) : text(artist)))
    .filter(Boolean)
    .join(', ');
  const image = item.image;
  const picture =
    typeof image === 'string'
      ? image
      : image && typeof image === 'object'
        ? text((image as Record<string, unknown>).path ?? (image as Record<string, unknown>).url)
        : '';
  return {
    uri,
    name: text(item.version) ? `${name} (${text(item.version)})` : name,
    kind: text(item.media_type) || fallbackKind,
    by: by || text(item.owner),
    image: picture || undefined,
    favorite: item.favorite === true,
  };
}

/** `get_library`'s answer: its items. */
export function libraryItems(response: unknown, kind: string): MusicItem[] {
  const items = response && typeof response === 'object' ? (response as Record<string, unknown>).items : undefined;
  return (Array.isArray(items) ? items : []).map(item => musicItem(item, kind)).filter((item): item is MusicItem => item !== null);
}

/** Where `search` answers each kind, by the kind. */
const SEARCH_KEYS: Record<LibraryKind, string> = {
  playlist: 'playlists',
  album: 'albums',
  artist: 'artists',
  track: 'tracks',
  radio: 'radio',
};

/** `search`'s answer: the items of one kind, or of every kind in the tabs' order. */
export function searchItems(response: unknown, kind?: LibraryKind): MusicItem[] {
  if (!response || typeof response !== 'object') return [];
  const found = response as Record<string, unknown>;
  const kinds = kind ? [kind] : LIBRARY_KINDS;
  return kinds.flatMap(name => {
    const items = found[SEARCH_KEYS[name]];
    return (Array.isArray(items) ? items : []).map(item => musicItem(item, name)).filter((item): item is MusicItem => item !== null);
  });
}

export interface PartyState {
  /** Music Assistant has its Party plugin set up. */
  available: boolean;
  /** Guests can join. */
  enabled: boolean;
  /** The link guests join by, while they can. */
  url: string | null;
  /** Lyrics to sing along to on the Party dashboard; null where Music Assistant does not say. */
  karaoke: boolean | null;
}

export const NO_PARTY: PartyState = { available: false, enabled: false, url: null, karaoke: null };

type Entities = Record<string, { state: string; attributes: Record<string, unknown> } | undefined>;

/**
 * A Music Assistant "Dashboard display": a screen -- a Chromecast running its
 * receiver, say -- that shows one of its dashboards, the Party one among them.
 * A media player of the `tv` class; its speakers are `speaker`s.
 */
const isDisplay = (entities: Entities, id: string) => entities[id]?.attributes.device_class === 'tv';

/** Music Assistant's players, by name: its own platform, not gone, and no display. */
export function musicPlayers(entities: Entities, platformOf: (entityId: string) => string | undefined): string[] {
  return musicEntities(entities, platformOf).filter(id => !isDisplay(entities, id));
}

/** Music Assistant's dashboard displays, by name. */
export function musicDisplays(entities: Entities, platformOf: (entityId: string) => string | undefined): string[] {
  return musicEntities(entities, platformOf).filter(id => isDisplay(entities, id));
}

/** Whether a display shows the Party dashboard now. */
export function showsParty(display: { state: string; attributes: Record<string, unknown> } | undefined): boolean {
  if (display?.state !== 'playing') return false;
  return display.attributes.media_content_id === 'party' || /party/i.test(String(display.attributes.media_title ?? ''));
}

function musicEntities(entities: Entities, platformOf: (entityId: string) => string | undefined): string[] {
  return Object.keys(entities)
    .filter(id => id.startsWith('media_player.') && platformOf(id) === MUSIC_ASSISTANT && entities[id]?.state !== 'unavailable')
    .sort((a, b) => String(entities[a]?.attributes.friendly_name ?? a).localeCompare(String(entities[b]?.attributes.friendly_name ?? b)));
}

/** A player as Music Assistant has it, whether or not Home Assistant shows it (see the integration's `music_assistant/players`). */
export interface MaPlayer {
  player_id: string;
  name: string;
  type?: string | null;
  available: boolean;
  /** "playing", "paused" or "idle". */
  state: string;
  powered: boolean | null;
  /** 0..1, or null. */
  volume: number | null;
  muted: boolean;
  title?: string | null;
  artist?: string | null;
  album?: string | null;
  image?: string | null;
  /** Its media player in Home Assistant, where Music Assistant exposes it there. */
  entity_id: string | null;
}

/**
 * The player to send music to, of Music Assistant's: the one chosen, where it
 * is still there; else the tile's own; else one that plays; else the first.
 */
export function chooseTarget(players: MaPlayer[], chosen: string | null, entity: string): MaPlayer | undefined {
  return (
    players.find(player => player.player_id === chosen) ??
    players.find(player => player.entity_id === entity) ??
    players.find(player => player.state === 'playing') ??
    players[0]
  );
}
