import { useCallback, useEffect, useMemo, useState } from 'react';
import { useHass } from '@hakit/core';
import { useCallService, useConnection } from './useHa';
import {
  libraryItems,
  musicPlayers,
  NO_PARTY,
  searchItems,
  type LibraryKind,
  type MusicItem,
  type PartyState,
} from '../lib/musicAssistant';

/** Music Assistant's players, by name; compared as text so a tile re-renders when one comes or goes. */
export function useMusicPlayers(): string[] {
  const list = useHass(state => musicPlayers(state.entities, id => state.entitiesRegistryDisplay[id]?.platform).join(' '));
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
 * tablet for this tile, the tile's own player until one is chosen. Only a
 * player that still exists counts.
 */
export function useTarget(tileId: string, fallback: string, players: string[]): [string, (player: string) => void] {
  const key = `better-wall-dashboard:music-target:${tileId}`;
  const [chosen, setChosen] = useState(() => read(key));
  const choose = useCallback(
    (player: string) => {
      write(key, player);
      setChosen(player);
    },
    [key]
  );
  return [chosen && players.includes(chosen) ? chosen : fallback, choose];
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

  const setEnabled = useCallback(
    (enabled: boolean) => {
      if (!connection || !entityId) return;
      setBusy(true);
      setError(null);
      connection
        .sendMessagePromise<PartyAnswer>({ type: 'better_wall_dashboard/music_assistant/set_party', entity_id: entityId, enabled })
        .then(result => setAnswer(previous => ({ ...result, entry_id: previous.entry_id })))
        .catch((err: { code?: string; message?: string }) =>
          setError({
            code: err?.code === 'needs_token' || err?.code === 'no_party' ? err.code : 'failed',
            message: err?.message ?? String(err),
          })
        )
        .finally(() => setBusy(false));
    },
    [connection, entityId]
  );

  return {
    party: { available: answer.available, enabled: answer.enabled, url: answer.url },
    entryId: answer.entry_id ?? null,
    busy,
    error,
    setEnabled,
    refresh,
  };
}

export type MusicAssistantState = ReturnType<typeof useMusicAssistant>;

/**
 * All a Music Assistant tile or button needs: the players, the one chosen to
 * play on (remembered under `key`), and party mode.
 */
export function useMusicAssistant(key: string, entity: string) {
  const players = useMusicPlayers();
  const [target, setTarget] = useTarget(key, entity, players);
  const party = useParty(entity || undefined);
  return { players, target, setTarget, ...party };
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
