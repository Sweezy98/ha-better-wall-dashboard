import { useCallback, useEffect, useMemo, useState } from 'react';
import { useHass } from '@hakit/core';
import { useCallService, useConnection, useEntity, useHassUrl } from './useHa';
import { playerOn, playerPicture } from '../lib/media';
import {
  MUSIC_ASSISTANT,
  chooseTarget,
  libraryItems,
  musicDisplays,
  NO_PARTY,
  NO_QUEUE,
  readQueue,
  showsParty,
  type MaQueue,
  type MaPlayer,
  searchItems,
  type LibraryKind,
  type MusicItem,
  type PartyState,
} from '../lib/musicAssistant';

/**
 * Every player Music Assistant has -- also those it keeps from Home
 * Assistant -- asked from Music Assistant through the integration: every few
 * seconds while `fast` (the details are open), less often otherwise.
 */
export function useMaPlayers(entityId: string | undefined, fast: boolean): MaPlayer[] {
  const connection = useConnection();
  const [players, setPlayers] = useState<MaPlayer[]>([]);
  useEffect(() => {
    if (!connection || !entityId) return;
    let alive = true;
    const ask = () =>
      connection
        .sendMessagePromise<MaPlayer[]>({ type: 'better_wall_dashboard/music_assistant/players', entity_id: entityId })
        .then(result => alive && setPlayers(Array.isArray(result) ? result : []))
        .catch(() => undefined);
    void ask();
    const timer = window.setInterval(() => void ask(), fast ? 4000 : 20_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, entityId, fast]);
  return players;
}

/**
 * Whether Music Assistant plays anything: any of its players Home Assistant
 * shows, live, or any of the rest, as Music Assistant last said.
 */
export function useMusicPlaying(entityId: string | undefined): boolean {
  const shown = useHass(state =>
    Object.keys(state.entities).some(
      id =>
        id.startsWith('media_player.') &&
        state.entitiesRegistryDisplay[id]?.platform === MUSIC_ASSISTANT &&
        state.entities[id]?.attributes.device_class !== 'tv' &&
        state.entities[id]?.state === 'playing'
    )
  );
  const players = useMaPlayers(entityId, false);
  return shown || players.some(player => player.state === 'playing');
}

/** Music Assistant's dashboard displays, by name, compared as text. */
export function useMusicDisplays(): string[] {
  const list = useHass(state => musicDisplays(state.entities, id => state.entitiesRegistryDisplay[id]?.platform).join(' '));
  return useMemo(() => list.split(' ').filter(Boolean), [list]);
}

const read = (key: string): string | null => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const write = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // A tablet that keeps nothing forgets the choice on reload: no harm.
  }
};

/**
 * The player music is sent to, chosen in the details: remembered by this
 * tablet for this tile or button, by Music Assistant's player id.
 */
function useChosen(key: string): [string | null, (playerId: string) => void] {
  const storage = `better-wall-dashboard:music-target:${key}`;
  const [chosen, setChosen] = useState(() => read(storage));
  const choose = useCallback(
    (playerId: string) => {
      write(storage, playerId);
      setChosen(playerId);
    },
    [storage]
  );
  return [chosen, choose];
}

interface PartyAnswer extends PartyState {
  entry_id?: string | null;
}

/** Why switching party mode failed, as the details say it: a known code, or the server's own words. */
export type PartyError = { code: 'needs_token' | 'no_party' | 'failed'; message: string };

/** How often party mode is asked after, so one switched in Music Assistant itself shows soon. */
const PARTY_POLL_MS = 15_000;

/**
 * Party mode of the Music Assistant behind a player, from the integration,
 * which asks Music Assistant: whether it can be had, whether guests can join,
 * and their link. Asked again every few seconds, and on `refresh` -- when the
 * details open, say.
 */
export function useParty(entityId: string | undefined): {
  party: PartyState;
  entryId: string | null;
  busy: boolean;
  error: PartyError | null;
  setEnabled: (enabled: boolean) => void;
  setKaraoke: (karaoke: boolean) => void;
  refresh: () => void;
} {
  const connection = useConnection();
  const [answer, setAnswer] = useState<PartyAnswer>(NO_PARTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<PartyError | null>(null);
  const [asked, setAsked] = useState(0);
  const refresh = useCallback(() => setAsked(count => count + 1), []);

  useEffect(() => {
    if (!connection || !entityId) return;
    let alive = true;
    const ask = () =>
      connection
        .sendMessagePromise<PartyAnswer>({ type: 'better_wall_dashboard/music_assistant/party', entity_id: entityId })
        .then(result => alive && setAnswer(result))
        .catch(() => alive && setAnswer(NO_PARTY));
    void ask();
    const timer = window.setInterval(() => void ask(), PARTY_POLL_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, entityId, asked]);

  const callService = useCallService();
  const displays = useMusicDisplays();
  /**
   * A party started here goes on the TV by itself: the Party dashboard on
   * each of Music Assistant's displays, which shows it without touching what
   * plays. Ended here, it comes off those that show it.
   */
  const partyOnDisplays = useCallback(
    (show: boolean) =>
      Promise.allSettled(
        displays
          .filter(id => show || showsParty(useHass.getState().entities[id]))
          .map(id =>
            show
              ? callService('media_player', 'play_media', { media_content_type: 'dashboard', media_content_id: 'party' }, { entity_id: id })
              : callService('media_player', 'turn_off', undefined, { entity_id: id })
          )
      ),
    [callService, displays]
  );

  const change = useCallback(
    (values: { enabled?: boolean; karaoke?: boolean }) => {
      if (!connection || !entityId) return;
      setBusy(true);
      setError(null);
      connection
        .sendMessagePromise<PartyAnswer>({ type: 'better_wall_dashboard/music_assistant/set_party', entity_id: entityId, ...values })
        .then(result => {
          setAnswer(previous => ({ ...result, entry_id: previous.entry_id }));
          if (values.enabled !== undefined) void partyOnDisplays(values.enabled && result.enabled);
        })
        .catch((err: { code?: string; message?: string }) =>
          setError({
            code: err?.code === 'needs_token' || err?.code === 'no_party' ? err.code : 'failed',
            message: err?.message ?? String(err),
          })
        )
        .finally(() => setBusy(false));
    },
    [connection, entityId, partyOnDisplays]
  );
  const setEnabled = useCallback((enabled: boolean) => change({ enabled }), [change]);
  const setKaraoke = useCallback((karaoke: boolean) => change({ karaoke }), [change]);

  return {
    party: { available: answer.available, enabled: answer.enabled, url: answer.url, karaoke: answer.karaoke ?? null },
    entryId: answer.entry_id ?? null,
    busy,
    error,
    setEnabled,
    setKaraoke,
    refresh,
  };
}

export type MusicAssistantState = ReturnType<typeof useMusicAssistant>;

/**
 * All a Music Assistant tile or button needs: Music Assistant's players, the
 * one chosen to play on (remembered under `key`), its displays, party mode,
 * and a way to send a player command.
 */
export function useMusicAssistant(key: string, entity: string, fast = false) {
  const connection = useConnection();
  const players = useMaPlayers(entity || undefined, fast);
  const displays = useMusicDisplays();
  const [chosen, setTarget] = useChosen(key);
  const target = chooseTarget(players, chosen, entity);
  const party = useParty(entity || undefined);
  const command = useCallback(
    (name: string, args: Record<string, unknown>) =>
      connection?.sendMessagePromise({ type: 'better_wall_dashboard/music_assistant/command', entity_id: entity, command: name, args }),
    [connection, entity]
  );
  return { entity, players, displays, target, setTarget, command, ...party };
}

/** How often the queue is asked again while it shows, so a song added elsewhere appears soon. */
const QUEUE_POLL_MS = 4000;

/**
 * The queue a Music Assistant player plays from -- the item playing and those
 * after it -- asked through the integration while `active` (the details show
 * it), again every few seconds and on `refresh`, after a change made here.
 */
export function useMaQueue(
  entityId: string | undefined,
  playerId: string | undefined,
  active: boolean
): { queue: MaQueue; loaded: boolean; refresh: () => void } {
  const connection = useConnection();
  const [state, setState] = useState<{ key: string; queue: MaQueue }>({ key: '', queue: NO_QUEUE });
  const [asked, setAsked] = useState(0);
  const refresh = useCallback(() => setAsked(count => count + 1), []);
  const key = `${entityId}|${playerId}`;

  useEffect(() => {
    if (!connection || !entityId || !playerId || !active) return;
    let alive = true;
    const ask = () =>
      connection
        .sendMessagePromise<unknown>({ type: 'better_wall_dashboard/music_assistant/queue', entity_id: entityId, player_id: playerId })
        .then(result => alive && setState({ key, queue: readQueue(result) }))
        .catch(() => alive && setState({ key, queue: NO_QUEUE }));
    void ask();
    const timer = window.setInterval(() => void ask(), QUEUE_POLL_MS);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, entityId, playerId, active, asked, key]);

  return { queue: state.key === key ? state.queue : NO_QUEUE, loaded: state.key === key, refresh };
}

/** Signed links already had, by picture: asked once per picture and tablet. */
const signed = new Map<string, string>();

/**
 * Pictures a tablet may not load by their own address -- Music Assistant's
 * `http://<ip>:8095/imageproxy/...` on a dashboard served over HTTPS, or from
 * outside the house -- as signed links to the integration's proxy. Any other
 * address is kept as it is. Asked in one go for all that are new.
 */
export function useSignedImages(urls: string[]): Record<string, string> {
  const connection = useConnection();
  const [, setVersion] = useState(0);
  const wanted = urls.filter(url => url.startsWith('http://'));
  const missing = wanted.filter(url => !signed.has(url)).join('\n');

  useEffect(() => {
    if (!connection || !missing) return;
    let alive = true;
    connection
      .sendMessagePromise<Record<string, string>>({ type: 'better_wall_dashboard/music_assistant/images', urls: missing.split('\n') })
      .then(links => {
        for (const [url, link] of Object.entries(links)) signed.set(url, link);
        if (alive) setVersion(version => version + 1);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [connection, missing]);

  return Object.fromEntries(urls.map(url => [url, url.startsWith('http://') ? (signed.get(url) ?? '') : url]));
}

/**
 * What the library holds of a kind -- or, given words, what Music Assistant
 * finds for them, in the library and its providers. Asked once per change of
 * either, the newest answer winning.
 */
export function useMusicLibrary(
  entryId: string | null,
  kind: LibraryKind,
  query: string
): { items: MusicItem[]; loading: boolean; failed: boolean } {
  const callService = useCallService();
  const [state, setState] = useState<{ key: string; items: MusicItem[]; failed: boolean }>({ key: '', items: [], failed: false });
  const words = query.trim();
  const key = `${entryId}|${kind}|${words}`;

  useEffect(() => {
    if (!entryId) return;
    let alive = true;
    // A word or two typed: wait for the typing to stop before asking.
    const timer = window.setTimeout(
      () => {
        const ask = words
          ? callService(
              'music_assistant',
              'search',
              { config_entry_id: entryId, name: words, media_type: [kind], limit: 40 },
              undefined,
              true
            ).then(result => searchItems(result?.response, kind))
          : callService(
              'music_assistant',
              'get_library',
              { config_entry_id: entryId, media_type: kind, limit: 120, order_by: kind === 'track' ? 'last_played_desc' : 'name' },
              undefined,
              true
            ).then(result => libraryItems(result?.response, kind));
        ask
          .then(items => alive && setState({ key, items, failed: false }))
          .catch(() => alive && setState({ key, items: [], failed: true }));
      },
      words ? 400 : 0
    );
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [callService, entryId, kind, words, key]);

  return {
    items: state.key === key ? state.items : [],
    loading: Boolean(entryId) && state.key !== key,
    failed: state.key === key && state.failed,
  };
}

export interface NowPlaying {
  /** Its Home Assistant media player, where there is one: its own controls then work. */
  entityId?: string;
  name: string;
  state: string;
  playing: boolean;
  on: boolean;
  title?: string;
  artist?: string;
  album?: string;
  image?: string;
  volume: number | null;
  muted: boolean;
}

/**
 * What a Music Assistant player plays: from its Home Assistant media player
 * where it has one -- live, as every state change arrives -- else as Music
 * Assistant last said.
 */
export function useNowPlaying(player: MaPlayer | undefined): NowPlaying | undefined {
  const entity = useEntity(player?.entity_id ?? undefined);
  const join = useHassUrl();
  const picture = useSignedImages(player?.image ? [player.image] : []);
  if (!player) return undefined;
  if (entity) {
    const attributes = entity.attributes as Record<string, unknown>;
    const image = playerPicture(attributes);
    const level = Number(attributes.volume_level);
    return {
      entityId: player.entity_id!,
      name: (attributes.friendly_name as string | undefined) ?? player.name,
      state: entity.state,
      playing: entity.state === 'playing',
      on: playerOn(entity),
      title: attributes.media_title as string | undefined,
      artist: attributes.media_artist as string | undefined,
      album: attributes.media_album_name as string | undefined,
      image: image && image.startsWith('/') && join ? join(image) : image,
      volume: Number.isFinite(level) && attributes.volume_level !== undefined ? level : null,
      muted: attributes.is_volume_muted === true,
    };
  }
  return {
    name: player.name,
    state: player.state,
    playing: player.state === 'playing',
    on: player.powered !== false && (player.state !== 'idle' || Boolean(player.title)),
    title: player.title ?? undefined,
    artist: player.artist ?? undefined,
    album: player.album ?? undefined,
    image: player.image ? picture[player.image] || undefined : undefined,
    volume: player.volume,
    muted: player.muted,
  };
}
