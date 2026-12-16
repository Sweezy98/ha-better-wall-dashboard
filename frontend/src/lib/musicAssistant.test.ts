import { describe, expect, it } from 'vitest';
import {
  chooseTarget,
  libraryItems,
  musicDisplays,
  musicItem,
  musicPlayers,
  searchItems,
  showsParty,
  type MaPlayer,
} from './musicAssistant';

describe('music assistant', () => {
  it('reads an item leniently', () => {
    expect(
      musicItem({
        uri: 'library://playlist/1',
        name: 'Party',
        media_type: 'playlist',
        image: 'http://ma/imageproxy/x',
        artists: [{ name: 'A' }, { name: 'B' }],
        favorite: true,
      })
    ).toEqual({
      uri: 'library://playlist/1',
      name: 'Party',
      kind: 'playlist',
      by: 'A, B',
      image: 'http://ma/imageproxy/x',
      favorite: true,
    });
    expect(musicItem({ name: 'No uri' })).toBeNull();
    expect(musicItem({ uri: 'x://1', name: 'Song', version: 'Live' }, 'track')).toMatchObject({ name: 'Song (Live)', kind: 'track' });
  });

  it('reads the library and the search', () => {
    expect(libraryItems({ items: [{ uri: 'a://1', name: 'One' }, null] }, 'album')).toHaveLength(1);
    expect(libraryItems(undefined, 'album')).toEqual([]);
    const found = { tracks: [{ uri: 't://1', name: 'T' }], playlists: [{ uri: 'p://1', name: 'P' }] };
    expect(searchItems(found, 'track').map(item => item.uri)).toEqual(['t://1']);
    expect(searchItems(found).map(item => item.kind)).toEqual(['playlist', 'track']);
  });

  it("lists Music Assistant's own players, by name", () => {
    const entities = {
      'media_player.b': { state: 'idle', attributes: { friendly_name: 'Bedroom' } },
      'media_player.a': { state: 'playing', attributes: { friendly_name: 'Attic' } },
      'media_player.gone': { state: 'unavailable', attributes: {} },
      'media_player.tv': { state: 'on', attributes: {} },
    };
    const platform = (id: string) => (id === 'media_player.tv' ? 'cast' : 'music_assistant');
    expect(musicPlayers(entities, platform)).toEqual(['media_player.a', 'media_player.b']);
  });

  it('tells its dashboard displays from its speakers', () => {
    const entities = {
      'media_player.tv': { state: 'playing', attributes: { device_class: 'tv', media_content_id: 'party' } },
      'media_player.kitchen': { state: 'idle', attributes: { device_class: 'speaker' } },
    };
    const platform = () => 'music_assistant';
    expect(musicDisplays(entities, platform)).toEqual(['media_player.tv']);
    expect(musicPlayers(entities, platform)).toEqual(['media_player.kitchen']);
    expect(showsParty(entities['media_player.tv'])).toBe(true);
    expect(showsParty({ state: 'playing', attributes: { media_title: 'Now playing' } })).toBe(false);
    expect(showsParty({ state: 'idle', attributes: { media_content_id: 'party' } })).toBe(false);
  });

  it('plays on the player chosen, else the tile own, else one that plays', () => {
    const player = (player_id: string, state = 'idle', entity_id: string | null = null): MaPlayer => ({
      player_id,
      name: player_id,
      available: true,
      state,
      powered: true,
      volume: null,
      muted: false,
      entity_id,
    });
    const players = [player('a'), player('b', 'playing'), player('c', 'idle', 'media_player.c')];
    expect(chooseTarget(players, 'a', 'media_player.c')?.player_id).toBe('a');
    expect(chooseTarget(players, 'gone', 'media_player.c')?.player_id).toBe('c');
    expect(chooseTarget(players, null, 'media_player.x')?.player_id).toBe('b');
    expect(chooseTarget([], null, '')).toBeUndefined();
  });
});
