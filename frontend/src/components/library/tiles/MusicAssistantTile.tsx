import { memo, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { hoverable, pressable } from '../../../themes/interaction';
import type { TileProps } from '../registry';
import { StyledTile } from './Tile.styled';
import Icon from '../../base/icon/Icon';
import WifiQr from '../../popups/WifiQr';
import MediaControls from '../../popups/media/MediaControls';
import MediaTimeline from '../../popups/media/MediaTimeline';
import MusicAssistantPopup from '../../popups/musicAssistant/MusicAssistantPopup';
import PartyQrPopup from '../../popups/musicAssistant/PartyQrPopup';
import { useEntity, useT } from '../../../hooks/useHa';
import { useAudio, usePlayerArt } from '../../../hooks/useMedia';
import { useMusicPlayers, useParty, useTarget } from '../../../hooks/useMusicAssistant';
import { pressedInside } from '../../../lib/dom';
import { missingState } from '../../../lib/format';
import { playerOn } from '../../../lib/media';

const StyledMusic = styled(StyledTile)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${u(1)};
  cursor: pointer;
  ${({ theme }) => hoverable(theme.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }

  /* The album art behind it all, darkened toward the text at the foot, as the media tile's. */
  .art {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.9;
    pointer-events: none;
  }

  .shade {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0) 28%, rgba(0, 0, 0, 0.55) 55%, rgba(0, 0, 0, 0.85) 100%);
    pointer-events: none;
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
    height: 100%;
    padding: ${u(0.8)};
    box-sizing: border-box;
  }

  .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: ${u(0.5)};
    min-height: 0;
  }

  .chip {
    display: flex;
    align-items: center;
    gap: ${u(0.45)};
    height: ${u(2.8)};
    min-width: 0;
    padding: 0 ${u(1)} 0 ${u(0.8)};
    border-radius: ${u(1.4)};
    font-size: ${u(0.95)};
    font-weight: 600;
    white-space: nowrap;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.bubble.header};
  }

  .chip span {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .chip > svg {
    flex: none;
    font-size: ${u(1.2)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${u(0.5)};
    min-height: 0;
  }

  /* The party's join code on the tile itself, to be scanned from the tile. */
  .party {
    width: ${u(9)};
    height: ${u(9)};
    padding: ${u(0.6)};
    border-radius: ${u(1)};
    box-sizing: border-box;
    background-color: rgba(0, 0, 0, 0.55);
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.colors.warm};
    ${({ theme }) => pressable('rgba(0, 0, 0, 0.7)', theme.bubble.pressed)}
  }

  .party .icon {
    display: none;
  }

  .info {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${u(0.3)};
    min-width: 0;
    text-shadow: 0 1px ${u(0.4)} rgba(0, 0, 0, 0.5);
  }

  .info > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .title {
    font-size: ${u(1.05)};
    font-weight: 600;
  }

  .status {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }

  /* Smaller, the code goes to a button, then the time line. Last, so they win. */
  @container (height < 19em) {
    .party {
      width: ${u(6)};
      height: ${u(6)};
      padding: ${u(0.4)};
    }
  }

  @container (height < 14em) {
    .timeline {
      display: none;
    }
  }

  /* Too low for a code beside the track: a button that shows it large. */
  @container (height < 17em) {
    .party {
      width: ${u(2.8)};
      height: ${u(2.8)};
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: ${u(1.35)};
      color: ${({ theme }) => theme.colors.warm};
    }

    .party .qr {
      display: none;
    }

    .party .icon {
      display: flex;
    }
  }

  @container (width < 15em) {
    .chip .volume {
      display: none;
    }
  }
`;

/**
 * Music Assistant as a tile, as the media tile: the art behind it, the
 * player it plays on and its volume at the top, the track and its controls
 * at the foot. While party mode is on, its join code sits on the tile for
 * guests to scan. A tap opens the details: the library, the player to play
 * on, and the party.
 */
const MusicAssistantTile: React.FC<TileProps> = ({ tile }) => {
  const t = useT();
  const theme = useTheme();
  const players = useMusicPlayers();
  const [target, setTarget] = useTarget(tile.id, tile.entity, players);
  const player = useEntity(target || undefined);
  const on = playerOn(player);
  const art = usePlayerArt(on ? target : undefined);
  const audio = useAudio(target, 'percent', '', '');
  const { party, entryId, busy, error, setEnabled } = useParty(tile.entity || undefined);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);

  const attributes = (player?.attributes ?? {}) as Record<string, unknown>;
  const name = tile.name || t('tile_music_assistant');
  const playerName = (attributes.friendly_name as string | undefined) ?? target;
  const mediaTitle = attributes.media_title as string | undefined;
  const artist = attributes.media_artist as string | undefined;
  const missing = missingState(player?.state);
  const title = on && mediaTitle ? mediaTitle : name;
  const status =
    on && mediaTitle
      ? [artist, attributes.media_album_name].filter(Boolean).join(' · ')
      : !player
        ? t('not_found')
        : missing
          ? t(missing)
          : t('media_nothing');
  const showCode = party.enabled && party.url;

  return (
    <>
      <StyledMusic
        data-on={player?.state === 'playing'}
        data-press
        style={{ '--on-color': theme.colors.accent } as React.CSSProperties}
        role='button'
        tabIndex={0}
        aria-label={name}
        onClick={event => {
          if (pressedInside(event, 'button')) return;
          setOpen(true);
        }}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {art && art !== failed && <img className='art' src={art} alt='' onError={() => setFailed(art)} />}
        {art && art !== failed && <div className='shade' />}
        <div className='body'>
          <div className='top'>
            <span className='chip' data-tip={t('music_play_on')}>
              <Icon icon='mdi:speaker-wireless' />
              <span>{playerName}</span>
              {audio.volume.level !== null && <span className='volume'>· {audio.volume.muted ? t('media_muted') : audio.volume.text}</span>}
            </span>
            {showCode && (
              <span className='right'>
                <button
                  type='button'
                  className='party'
                  aria-label={t('music_party_code')}
                  data-tip={t('music_party_code')}
                  onClick={() => setCode(true)}
                >
                  <span className='qr'>
                    <WifiQr payload={party.url!} icon='mdi:party-popper' />
                  </span>
                  <Icon className='icon' icon='mdi:qrcode' />
                </button>
              </span>
            )}
          </div>
          <div className='info'>
            <span className='title'>{title}</span>
            <span className='status'>{status}</span>
          </div>
          <MediaTimeline className='timeline' entityId={on ? target : undefined} />
          <MediaControls className='controls' entityId={target} />
        </div>
      </StyledMusic>
      {/* Beside the tile, not in it: its class rules would reach into the popup. */}
      <MusicAssistantPopup
        open={open}
        onClose={() => setOpen(false)}
        name={name}
        target={target}
        players={players}
        onTarget={setTarget}
        entryId={entryId}
        party={party}
        partyBusy={busy}
        partyError={error}
        onParty={setEnabled}
        onShowCode={() => setCode(true)}
      />
      {party.url && <PartyQrPopup open={code} onClose={() => setCode(false)} url={party.url} title={t('music_party')} />}
    </>
  );
};

export default memo(MusicAssistantTile);
