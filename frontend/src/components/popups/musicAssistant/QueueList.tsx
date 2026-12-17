import { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { pressable } from '../../../themes/interaction';
import Icon from '../../base/icon/Icon';
import { useHassUrl, useT } from '../../../hooks/useHa';
import { useSignedImages } from '../../../hooks/useMusicAssistant';
import { formatPlayTime } from '../../../lib/media';
import { queueItemFree, type MaQueue, type QueueItem } from '../../../lib/musicAssistant';

/**
 * The queue as a list, the item playing first: a row per item with its
 * thumbnail, name, maker and length. A tap plays from that item on; an item
 * not yet with the player can be played next or taken out.
 */
const StyledQueue = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: ${u(0.3)};
  scrollbar-width: thin;

  .heading {
    padding: ${u(0.6)} ${u(0.4)} ${u(0.2)};
    font-size: ${u(0.85)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
  }

  .empty {
    padding: ${u(2)};
    text-align: center;
    color: ${({ theme }) => theme.text.muted};
  }
`;

const StyledRow = styled.div<{ $current: boolean; $actions: boolean }>`
  display: flex;
  align-items: center;
  gap: ${u(0.4)};
  min-width: 0;
  border-radius: ${u(0.9)};
  background: ${({ theme, $current }) => ($current ? theme.bubble.header : 'transparent')};

  .play {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
    min-width: 0;
    padding: ${u(0.45)} ${u(0.5)};
    border-radius: ${u(0.9)};
    text-align: left;
    ${({ theme }) => pressable('transparent', theme.bubble.pressed)}
  }

  .play:disabled {
    opacity: 0.45;
  }

  .thumb {
    flex: 0 0 auto;
    width: ${u(3.2)};
    height: ${u(3.2)};
    border-radius: ${u(0.5)};
    object-fit: cover;
    background: ${({ theme }) => theme.bubble.icon};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    color: ${({ theme, $current }) => ($current ? theme.colors.accent : theme.text.muted)};
  }

  .text {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .name,
  .by {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${u(1)};
    font-weight: ${({ $current }) => ($current ? 700 : 600)};
    color: ${({ theme, $current }) => ($current ? theme.colors.accent : theme.text.primary)};
  }

  .by {
    font-size: ${u(0.82)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .length {
    flex: 0 0 auto;
    font-size: ${u(0.82)};
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.text.muted};
  }

  /* As wide on every row, so the lengths line up whatever a row offers. */
  .actions {
    flex: 0 0 auto;
    display: ${({ $actions }) => ($actions ? 'flex' : 'none')};
    justify-content: flex-end;
    gap: ${u(0.2)};
    width: ${u(5.8)};
  }

  .action {
    flex: 0 0 auto;
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.25)};
    color: ${({ theme }) => theme.text.secondary};
    ${({ theme }) => pressable('transparent', theme.bubble.pressed)}
  }
`;

const Row: React.FC<{
  item: QueueItem;
  image: string | undefined;
  current: boolean;
  free: boolean;
  next: boolean;
  /** Whether any row offers its buttons: then every row keeps room for them. */
  actions: boolean;
  onPlay: () => void;
  onNext: () => void;
  onRemove: () => void;
}> = ({ item, image: picture, current, free, next, actions, onPlay, onNext, onRemove }) => {
  const t = useT();
  const theme = useTheme();
  const join = useHassUrl();
  const [failed, setFailed] = useState(false);
  const image = picture && picture.startsWith('/') && join ? join(picture) : picture;
  return (
    <StyledRow $current={current} $actions={actions} aria-current={current || undefined}>
      <button
        type='button'
        className='play'
        disabled={!item.available}
        onClick={onPlay}
        aria-label={`${t('music_play_from_here')}: ${item.name}`}
      >
        {current ? (
          <span className='thumb'>
            <Icon icon='mdi:equalizer' color={theme.colors.accent} />
          </span>
        ) : image && !failed ? (
          <img className='thumb' src={image} alt='' loading='lazy' onError={() => setFailed(true)} />
        ) : (
          <span className='thumb'>
            <Icon icon='mdi:music-note' />
          </span>
        )}
        <span className='text'>
          <span className='name'>{item.name}</span>
          {(item.artist || item.album) && <span className='by'>{[item.artist, item.album].filter(Boolean).join(' · ')}</span>}
        </span>
        {item.duration !== null && <span className='length'>{formatPlayTime(item.duration)}</span>}
      </button>
      <span className='actions'>
        {free && !next && (
          <button type='button' className='action' aria-label={t('music_play_next')} data-tip={t('music_play_next')} onClick={onNext}>
            <Icon icon='mdi:playlist-play' />
          </button>
        )}
        {free && (
          <button
            type='button'
            className='action'
            aria-label={t('music_remove_from_queue')}
            data-tip={t('music_remove_from_queue')}
            onClick={onRemove}
          >
            <Icon icon='mdi:close' />
          </button>
        )}
      </span>
    </StyledRow>
  );
};

interface QueueListProps {
  queue: MaQueue;
  loading: boolean;
  onPlay: (item: QueueItem) => void;
  onNext: (item: QueueItem) => void;
  onRemove: (item: QueueItem) => void;
}

const QueueList: React.FC<QueueListProps> = ({ queue, loading, onPlay, onNext, onRemove }) => {
  const t = useT();
  const images = useSignedImages(queue.items.map(item => item.image).filter((image): image is string => Boolean(image)));
  const playing = queue.items.find(item => item.index === queue.currentIndex);
  const upcoming = queue.items.filter(item => item !== playing);
  // The first item that may still be moved: "play next" would leave it where it is.
  const firstFree = upcoming.find(item => queueItemFree(queue, item));
  const row = (item: QueueItem) => (
    <Row
      key={item.id}
      item={item}
      image={item.image ? images[item.image] || undefined : undefined}
      current={item === playing}
      free={queueItemFree(queue, item)}
      next={item === firstFree}
      actions={firstFree !== undefined}
      onPlay={() => onPlay(item)}
      onNext={() => onNext(item)}
      onRemove={() => onRemove(item)}
    />
  );
  if (queue.items.length === 0) {
    return (
      <StyledQueue>
        <span className='empty'>{loading ? t('music_loading') : t('music_queue_empty')}</span>
      </StyledQueue>
    );
  }
  const after = queue.currentIndex === null ? queue.total : queue.total - queue.currentIndex - 1;
  return (
    <StyledQueue aria-label={t('music_queue')}>
      {playing && <span className='heading'>{t('media_now_playing')}</span>}
      {playing && row(playing)}
      {upcoming.length > 0 && <span className='heading'>{t('music_up_next', { count: Math.max(after, upcoming.length) })}</span>}
      {upcoming.map(row)}
    </StyledQueue>
  );
};

export default QueueList;
