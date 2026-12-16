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
}

export const NO_PARTY: PartyState = { available: false, enabled: false, url: null };

/** A player's Music Assistant players, of those in a list: its own platform, not gone. */
export function musicPlayers(
  entities: Record<string, { state: string; attributes: Record<string, unknown> } | undefined>,
  platformOf: (entityId: string) => string | undefined
): string[] {
  return Object.keys(entities)
    .filter(id => id.startsWith('media_player.') && platformOf(id) === MUSIC_ASSISTANT && entities[id]?.state !== 'unavailable')
    .sort((a, b) => String(entities[a]?.attributes.friendly_name ?? a).localeCompare(String(entities[b]?.attributes.friendly_name ?? b)));
}
