import { describe, expect, it } from 'vitest';
import { libraryItems, musicItem, musicPlayers, searchItems } from './musicAssistant';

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
});
