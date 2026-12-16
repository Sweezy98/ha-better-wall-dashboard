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

/**
 * Party mode of the Music Assistant behind a player, from the integration,
 * which asks Music Assistant: whether it can be had, whether guests can join,
 * and their link. Asked again every minute, so a party switched elsewhere shows.
 */
export function useParty(entityId: string | undefined): {
  party: PartyState;
  entryId: string | null;
  busy: boolean;
  error: string | null;
  setEnabled: (enabled: boolean) => void;
} {
  const connection = useConnection();
  const [answer, setAnswer] = useState<PartyAnswer>(NO_PARTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!connection || !entityId) return;
    let alive = true;
    const ask = () =>
      connection
        .sendMessagePromise<PartyAnswer>({ type: 'better_wall_dashboard/music_assistant/party', entity_id: entityId })
        .then(result => alive && setAnswer(result))
        .catch(() => alive && setAnswer(NO_PARTY));
    void ask();
    const timer = window.setInterval(() => void ask(), 60_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, entityId]);

  const setEnabled = useCallback(
    (enabled: boolean) => {
      if (!connection || !entityId) return;
      setBusy(true);
      setError(null);
      connection
        .sendMessagePromise<PartyAnswer>({ type: 'better_wall_dashboard/music_assistant/set_party', entity_id: entityId, enabled })
        .then(result => setAnswer(previous => ({ ...result, entry_id: previous.entry_id })))
        .catch((err: { message?: string }) => setError(err?.message ?? String(err)))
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
  };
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
