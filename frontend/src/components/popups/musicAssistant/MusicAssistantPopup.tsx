import { memo, useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { pressable } from '../../../themes/interaction';
import Popup from '../../base/popup/Popup';
import Bubble from '../../base/bubble/Bubble';
import Icon from '../../base/icon/Icon';
import Segmented from '../../base/segmented/Segmented';
import MediaControls from '../media/MediaControls';
import MediaTimeline from '../media/MediaTimeline';
import VolumeRow from './VolumeRow';
import PartyControls from './PartyControls';
import MaTransport from './MaTransport';
import QueueList from './QueueList';
import { useHassUrl, useT } from '../../../hooks/useHa';
import { useAudio } from '../../../hooks/useMedia';
import { useMaQueue, useMusicLibrary, useNowPlaying, useSignedImages, type MusicAssistantState } from '../../../hooks/useMusicAssistant';
import { LIBRARY_KINDS, type LibraryKind, type MaPlayer, type MusicItem, type QueueItem } from '../../../lib/musicAssistant';
import type { TranslationKey } from '../../../lib/i18n';

/**
 * One screen: what plays, where to, and the party at the left; at the right
 * the queue, or the library -- its kinds as tabs over a grid of covers, a
 * search over them. Only the list or the grid scrolls.
 */
const StyledBody = styled.div`
  flex: 1 1 auto;
  display: grid;
  grid-template-columns: minmax(${u(22)}, 1fr) minmax(0, 2.2fr);
  gap: ${u(1.4)};
  min-height: 0;

  h3 {
    margin: 0 0 ${u(0.5)};
    font-size: ${u(1.05)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: ${u(1)};
    min-width: 0;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }

  .column::-webkit-scrollbar {
    display: none;
  }

  .column > * {
    flex-shrink: 0;
  }

  .now {
    display: flex;
    flex-direction: column;
    gap: ${u(0.8)};
    padding: ${u(1)};
    border-radius: ${u(1)};
    background: ${({ theme }) => theme.bubble.background};
  }

  .now .cover {
    width: 100%;
    aspect-ratio: 1;
    max-height: ${u(18)};
    object-fit: cover;
    border-radius: ${u(0.8)};
    background: ${({ theme }) => theme.bubble.icon};
  }

  .now .placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(4)};
    color: ${({ theme }) => theme.text.muted};
  }

  .now .title {
    font-size: ${u(1.3)};
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .now .artist {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .bubbles {
    display: grid;
    gap: ${u(0.6)};
  }

  .split {
    position: relative;
    min-width: 0;
  }

  .split:has(.move) > button:first-child {
    padding-right: ${u(3.6)};
  }

  .split > .move {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: ${u(3.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 0 ${u(1.7)} ${u(1.7)} 0;
    background: none;
    color: ${({ theme }) => theme.text.secondary};
    font-size: ${u(1.2)};
    ${({ theme }) => pressable(theme.bubble.hover, theme.bubble.pressed)}
  }

  .library {
    display: flex;
    flex-direction: column;
    gap: ${u(0.9)};
    min-width: 0;
    min-height: 0;
  }

  .bar {
    display: flex;
    align-items: center;
    gap: ${u(1)};
    flex-wrap: wrap;
  }

  .search {
    flex: 1 1 ${u(16)};
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    height: ${u(3)};
    padding: 0 ${u(1)};
    border-radius: ${u(1.5)};
    background: ${({ theme }) => theme.bubble.background};
    color: ${({ theme }) => theme.text.secondary};
  }

  .search input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: none;
    color: ${({ theme }) => theme.text.primary};
    font: inherit;
    font-size: ${u(1)};
  }

  .grid {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${u(10.5)}, 1fr));
    align-content: start;
    gap: ${u(0.9)};
    scrollbar-width: thin;
  }

  .empty {
    grid-column: 1 / -1;
    padding: ${u(2)};
    text-align: center;
    color: ${({ theme }) => theme.text.muted};
  }
`;

/** One item of the library: its cover, name and maker; a tap plays it, the plus adds it to the queue. */
const StyledItem = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${u(0.35)};
  min-width: 0;

  .play {
    display: flex;
    flex-direction: column;
    gap: ${u(0.35)};
    min-width: 0;
    padding: ${u(0.4)};
    border-radius: ${u(0.9)};
    text-align: left;
    ${({ theme }) => pressable('transparent', theme.bubble.pressed)}
  }

  .art {
    width: 100%;
    aspect-ratio: 1;
    border-radius: ${u(0.7)};
    object-fit: cover;
    background: ${({ theme }) => theme.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(2.6)};
    color: ${({ theme }) => theme.text.muted};
  }

  .name,
  .by {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${u(0.95)};
    font-weight: 600;
  }

  .by {
    font-size: ${u(0.8)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .add {
    position: absolute;
    top: ${u(0.8)};
    right: ${u(0.8)};
    width: ${u(2.6)};
    height: ${u(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.3)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.5);
    ${({ theme }) => pressable('rgba(0, 0, 0, 0.65)', theme.bubble.pressed)}
  }
`;

/** What the right side shows: the queue, or a kind of the library. */
type View = 'queue' | LibraryKind;

const KIND_ICONS: Record<LibraryKind, string> = {
  playlist: 'mdi:playlist-music',
  album: 'mdi:album',
  artist: 'mdi:account-music',
  track: 'mdi:music-note',
  radio: 'mdi:radio',
};

const KIND_LABELS: Record<LibraryKind, TranslationKey> = {
  playlist: 'music_playlists',
  album: 'music_albums',
  artist: 'music_artists',
  track: 'music_tracks',
  radio: 'music_radio',
};

const Item: React.FC<{
  item: MusicItem;
  kind: LibraryKind;
  image: string | undefined;
  onPlay: (item: MusicItem, enqueue: 'play' | 'add') => void;
}> = ({ item, kind, image: picture, onPlay }) => {
  const t = useT();
  const join = useHassUrl();
  const [failed, setFailed] = useState(false);
  const image = picture && picture.startsWith('/') && join ? join(picture) : picture;
  return (
    <StyledItem>
      <button type='button' className='play' onClick={() => onPlay(item, 'play')} aria-label={`${t('media_play')}: ${item.name}`}>
        {image && !failed ? (
          <img className='art' src={image} alt='' loading='lazy' onError={() => setFailed(true)} />
        ) : (
          <span className='art'>
            <Icon icon={KIND_ICONS[kind]} />
          </span>
        )}
        <span className='name'>{item.name}</span>
        {item.by && <span className='by'>{item.by}</span>}
      </button>
      {kind !== 'artist' && kind !== 'radio' && (
        <button
          type='button'
          className='add'
          aria-label={t('music_add_to_queue')}
          data-tip={t('music_add_to_queue')}
          onClick={() => onPlay(item, 'add')}
        >
          <Icon icon='mdi:playlist-plus' />
        </button>
      )}
    </StyledItem>
  );
};

/** A player of Music Assistant's to send music to: the one chosen lit; while that one plays, a button at another's end moves the music there. */
const PlayerBubble: React.FC<{ player: MaPlayer; chosen: boolean; moveable: boolean; onChoose: () => void; onMove: () => void }> = ({
  player,
  chosen,
  moveable,
  onChoose,
  onMove,
}) => {
  const t = useT();
  const theme = useTheme();
  const state =
    player.state === 'playing'
      ? (player.title ?? t('media_play'))
      : player.state === 'paused'
        ? t('media_pause')
        : player.powered === false
          ? t('off')
          : t('music_idle');
  return (
    <div className='split'>
      <Bubble
        name={player.name}
        state={state}
        icon={chosen ? 'mdi:speaker-wireless' : player.type === 'group' ? 'mdi:speaker-multiple' : 'mdi:speaker'}
        iconColor={chosen ? theme.colors.accent : undefined}
        active={chosen || player.state === 'playing'}
        lit={chosen}
        trailing={chosen ? <Icon icon='mdi:check' color={theme.colors.accent} /> : undefined}
        onClick={onChoose}
      />
      {/* Beside the bubble, not in it: a button may not hold another. */}
      {moveable && (
        <button type='button' className='move' aria-label={t('music_move_here')} data-tip={t('music_move_here')} onClick={onMove}>
          <Icon icon='mdi:swap-horizontal' />
        </button>
      )}
    </div>
  );
};

interface MusicAssistantPopupProps {
  open: boolean;
  onClose: () => void;
  name: string;
  music: MusicAssistantState;
}

/**
 * Music Assistant up close: what plays and the controls, the player it plays
 * on -- any of Music Assistant's own, also those it keeps from Home
 * Assistant -- party mode with its join code, and the library to play from:
 * playlists, albums, artists, tracks and radio, or whatever a search finds.
 */
const MusicAssistantPopup: React.FC<MusicAssistantPopupProps> = ({ open, onClose, name, music }) => {
  const theme = useTheme();
  return (
    <Popup
      open={open}
      onClose={onClose}
      title={name}
      subtitle={music.target?.name}
      icon='mdi:music-box-multiple'
      iconColor={theme.colors.accent}
      full
      fixedBody
    >
      <Body music={music} />
    </Popup>
  );
};

const Body: React.FC<{ music: MusicAssistantState }> = ({ music }) => {
  const t = useT();
  const { target, players, setTarget, entryId, party, refresh } = music;
  // Opened: party mode as it is now, not as it was at the last poll.
  useEffect(() => refresh(), [refresh]);
  const now = useNowPlaying(target);
  const [failed, setFailed] = useState<string | null>(null);
  // Opened while something plays: its queue first; else the library.
  const [view, setView] = useState<View>(() => (target?.state === 'playing' || target?.state === 'paused' ? 'queue' : 'playlist'));
  const queueShown = view === 'queue';
  const kind: LibraryKind = queueShown ? 'playlist' : view;
  const [query, setQuery] = useState('');
  const { items, loading, failed: libraryFailed } = useMusicLibrary(queueShown ? null : entryId, kind, query);
  const { queue, loaded: queueLoaded, refresh: refreshQueue } = useMaQueue(music.entity || undefined, target?.player_id, queueShown);
  // Music Assistant's own addresses for its covers, signed through the integration.
  const images = useSignedImages(items.map(item => item.image).filter((image): image is string => Boolean(image)));
  const audio = useAudio(now?.entityId ?? '', 'percent', '', '');

  const play = (item: MusicItem, enqueue: 'play' | 'add') => {
    if (target) void music.command('player_queues/play_media', { queue_id: target.player_id, media: [item.uri], option: enqueue });
  };
  /** A change to the queue, then the queue asked again: it shows at once, not at the next poll. */
  const inQueue = (command: string, args: Record<string, unknown>) => {
    if (queue.queueId) void music.command(command, { queue_id: queue.queueId, ...args })?.finally(refreshQueue);
  };
  const playFrom = (item: QueueItem) => inQueue('player_queues/play_index', { index: item.id });
  const playNext = (item: QueueItem) => inQueue('player_queues/move_item', { queue_item_id: item.id, pos_shift: 0 });
  const remove = (item: QueueItem) => inQueue('player_queues/delete_item', { item_id_or_index: item.id });
  const move = (to: string) => {
    if (target) void music.command('player_queues/transfer', { source_queue_id: target.player_id, target_queue_id: to, auto_play: true });
    setTarget(to);
  };

  return (
    <StyledBody>
      <div className='column'>
        <section className='now' aria-label={t('media_now_playing')}>
          {now?.image && now.image !== failed ? (
            <img className='cover' src={now.image} alt='' onError={() => setFailed(now.image!)} />
          ) : (
            <span className='cover placeholder'>
              <Icon icon='mdi:music' />
            </span>
          )}
          <span className='title'>{now?.on && now.title ? now.title : t('media_nothing')}</span>
          {now?.on && (now.artist || now.album) && <span className='artist'>{[now.artist, now.album].filter(Boolean).join(' · ')}</span>}
          {now?.entityId ? (
            <>
              <MediaTimeline entityId={now.on ? now.entityId : undefined} seekable />
              <MediaControls entityId={now.entityId} full />
              {/* In the player's own card, not a card of its own: the column keeps its room. */}
              {audio.volume.level !== null && <VolumeRow entityId={now.entityId} volume={audio.volume} />}
            </>
          ) : (
            now && <MaTransport music={music} now={now} volume />
          )}
        </section>
        {party.available && (
          <section>
            <h3>{t('music_party')}</h3>
            <PartyControls
              party={party}
              busy={music.busy}
              error={music.error}
              setEnabled={music.setEnabled}
              setKaraoke={music.setKaraoke}
              displays={music.displays}
            />
          </section>
        )}
        <section>
          <h3>{t('music_play_on')}</h3>
          <div className='bubbles'>
            {players.map(player => (
              <PlayerBubble
                key={player.player_id}
                player={player}
                chosen={player.player_id === target?.player_id}
                moveable={player.player_id !== target?.player_id && target?.state === 'playing'}
                onChoose={() => setTarget(player.player_id)}
                onMove={() => move(player.player_id)}
              />
            ))}
          </div>
        </section>
      </div>
      <div className='library'>
        <div className='bar'>
          <Segmented
            label={t('music_library')}
            value={view}
            options={[
              { value: 'queue' as View, label: t('music_queue') },
              ...LIBRARY_KINDS.map(value => ({ value: value as View, label: t(KIND_LABELS[value]) })),
            ]}
            onChange={setView}
          />
          {!queueShown && (
            <label className='search'>
              <Icon icon='mdi:magnify' />
              <input type='search' value={query} placeholder={t('music_search')} onChange={event => setQuery(event.target.value)} />
            </label>
          )}
        </div>
        {queueShown ? (
          <QueueList queue={queue} loading={!queueLoaded} onPlay={playFrom} onNext={playNext} onRemove={remove} />
        ) : (
          <div className='grid'>
            {items.map(item => (
              <Item key={item.uri} item={item} kind={kind} image={item.image && (images[item.image] || undefined)} onPlay={play} />
            ))}
            {!entryId && <span className='empty'>{t('not_found')}</span>}
            {entryId && loading && items.length === 0 && <span className='empty'>{t('music_loading')}</span>}
            {entryId && !loading && libraryFailed && <span className='empty'>{t('music_failed')}</span>}
            {entryId && !loading && !libraryFailed && items.length === 0 && <span className='empty'>{t('music_nothing_found')}</span>}
          </div>
        )}
      </div>
    </StyledBody>
  );
};

export default memo(MusicAssistantPopup);
