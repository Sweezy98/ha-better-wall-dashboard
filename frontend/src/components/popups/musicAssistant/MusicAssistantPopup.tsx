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
import VolumeCard from '../media/VolumeCard';
import { useCallService, useEntity, useHassUrl, useT } from '../../../hooks/useHa';
import { useAudio, usePlayerArt } from '../../../hooks/useMedia';
import { useMusicLibrary, useSignedImages, type MusicAssistantState, type PartyError } from '../../../hooks/useMusicAssistant';
import PartyQrPopup from './PartyQrPopup';
import { playerOn } from '../../../lib/media';
import { LIBRARY_KINDS, type LibraryKind, type MusicItem } from '../../../lib/musicAssistant';
import type { TranslationKey } from '../../../lib/i18n';

/**
 * One screen: what plays, where to, and the party at the left; the library at
 * the right, its kinds as tabs over a grid of covers, a search over them.
 * Only the grid scrolls.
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

/** A player to send music to: the one chosen lit; while another plays, a button at its end moves the music here. */
const PlayerBubble: React.FC<{ id: string; chosen: boolean; from: string; onChoose: () => void }> = ({ id, chosen, from, onChoose }) => {
  const t = useT();
  const theme = useTheme();
  const callService = useCallService();
  const entity = useEntity(id);
  const source = useEntity(from);
  if (!entity) return null;
  const on = playerOn(entity);
  const moveable = !chosen && source?.state === 'playing';
  return (
    <div className='split'>
      <Bubble
        name={(entity.attributes.friendly_name as string | undefined) ?? id}
        state={
          entity.state === 'playing' ? ((entity.attributes.media_title as string | undefined) ?? t('media_play')) : on ? t('on') : t('off')
        }
        icon={chosen ? 'mdi:speaker-wireless' : 'mdi:speaker'}
        iconColor={chosen ? theme.colors.accent : undefined}
        active={chosen || on}
        lit={chosen}
        trailing={chosen ? <Icon icon='mdi:check' color={theme.colors.accent} /> : undefined}
        onClick={onChoose}
      />
      {/* Beside the bubble, not in it: a button may not hold another. */}
      {moveable && (
        <button
          type='button'
          className='move'
          aria-label={t('music_move_here')}
          data-tip={t('music_move_here')}
          onClick={() => {
            void callService('music_assistant', 'transfer_queue', { source_player: from, auto_play: true }, { entity_id: id });
            onChoose();
          }}
        >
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
 * on -- any of Music Assistant's, chosen here -- party mode and its code, and
 * the library to play from: playlists, albums, artists, tracks and radio, or
 * whatever a search finds.
 */
const MusicAssistantPopup: React.FC<MusicAssistantPopupProps> = ({ open, onClose, name, music }) => {
  const theme = useTheme();
  const player = useEntity(music.target);
  const [code, setCode] = useState(false);
  const subtitle = (player?.attributes.friendly_name as string | undefined) ?? music.target;
  return (
    <>
      <Popup
        open={open}
        onClose={onClose}
        title={name}
        subtitle={subtitle}
        icon='mdi:music-box-multiple'
        iconColor={theme.colors.accent}
        full
        fixedBody
      >
        <Body music={music} onShowCode={() => setCode(true)} />
      </Popup>
      {music.party.url && <PartyQrPopup open={open && code} onClose={() => setCode(false)} url={music.party.url} title={name} />}
    </>
  );
};

/** Why party mode could not be switched, in words a guest at the tablet can pass on. */
const partyErrorKey = (error: PartyError): TranslationKey =>
  error.code === 'needs_token' ? 'music_party_needs_token' : error.code === 'no_party' ? 'music_party_no_plugin' : 'music_party_failed';

const Body: React.FC<{ music: MusicAssistantState; onShowCode: () => void }> = ({ music, onShowCode }) => {
  const { target, players, setTarget: onTarget, entryId, party, busy: partyBusy, error: partyError, setEnabled: onParty, refresh } = music;
  // Opened: party mode as it is now, not as it was at the last poll.
  useEffect(() => refresh(), [refresh]);
  const t = useT();
  const theme = useTheme();
  const callService = useCallService();
  const player = useEntity(target);
  const on = playerOn(player);
  const art = usePlayerArt(on ? target : undefined);
  const audio = useAudio(target, 'percent', '', '');
  const [failed, setFailed] = useState<string | null>(null);
  const [kind, setKind] = useState<LibraryKind>('playlist');
  const [query, setQuery] = useState('');
  const { items, loading, failed: libraryFailed } = useMusicLibrary(entryId, kind, query);
  // Music Assistant's own addresses for its covers, signed through the integration.
  const images = useSignedImages(items.map(item => item.image).filter((image): image is string => Boolean(image)));
  const attributes = (player?.attributes ?? {}) as Record<string, unknown>;

  const play = (item: MusicItem, enqueue: 'play' | 'add') =>
    void callService(
      'music_assistant',
      'play_media',
      { media_id: item.uri, media_type: item.kind || kind, enqueue },
      { entity_id: target }
    );

  return (
    <StyledBody>
      <div className='column'>
        <section className='now' aria-label={t('media_now_playing')}>
          {art && art !== failed ? (
            <img className='cover' src={art} alt='' onError={() => setFailed(art)} />
          ) : (
            <span className='cover placeholder'>
              <Icon icon='mdi:music' />
            </span>
          )}
          <span className='title'>{on ? ((attributes.media_title as string | undefined) ?? t('media_nothing')) : t('media_nothing')}</span>
          {on && Boolean(attributes.media_artist || attributes.media_album_name) && (
            <span className='artist'>{[attributes.media_artist, attributes.media_album_name].filter(Boolean).join(' · ')}</span>
          )}
          <MediaTimeline entityId={on ? target : undefined} seekable />
          <MediaControls entityId={target} full />
        </section>
        {audio.volume.level !== null && <VolumeCard entityId={target} volume={audio.volume} />}
        <section>
          <h3>{t('music_play_on')}</h3>
          <div className='bubbles'>
            {players.map(id => (
              <PlayerBubble key={id} id={id} chosen={id === target} from={target} onChoose={() => onTarget(id)} />
            ))}
          </div>
        </section>
        {party.available && (
          <section>
            <h3>{t('music_party')}</h3>
            <div className='bubbles'>
              <Bubble
                name={t('music_party_mode')}
                state={
                  partyBusy
                    ? t('music_party_switching')
                    : partyError
                      ? t(partyErrorKey(partyError))
                      : party.enabled
                        ? t('music_party_on')
                        : t('off')
                }
                icon='mdi:party-popper'
                iconColor={party.enabled ? theme.colors.warm : undefined}
                active={party.enabled}
                lit={party.enabled}
                onClick={partyBusy ? undefined : () => onParty(!party.enabled)}
              />
              {party.enabled && party.url && (
                <Bubble name={t('music_party_code')} state={t('music_party_code_hint')} icon='mdi:qrcode' onClick={onShowCode} />
              )}
            </div>
          </section>
        )}
      </div>
      <div className='library'>
        <div className='bar'>
          <Segmented
            label={t('music_library')}
            value={kind}
            options={LIBRARY_KINDS.map(value => ({ value, label: t(KIND_LABELS[value]) }))}
            onChange={setKind}
          />
          <label className='search'>
            <Icon icon='mdi:magnify' />
            <input type='search' value={query} placeholder={t('music_search')} onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        <div className='grid'>
          {items.map(item => (
            <Item key={item.uri} item={item} kind={kind} image={item.image && (images[item.image] || undefined)} onPlay={play} />
          ))}
          {!entryId && <span className='empty'>{t('not_found')}</span>}
          {entryId && loading && items.length === 0 && <span className='empty'>{t('music_loading')}</span>}
          {entryId && !loading && libraryFailed && <span className='empty'>{t('music_failed')}</span>}
          {entryId && !loading && !libraryFailed && items.length === 0 && <span className='empty'>{t('music_nothing_found')}</span>}
        </div>
      </div>
    </StyledBody>
  );
};

export default memo(MusicAssistantPopup);
