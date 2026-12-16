import { memo, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { hoverable } from '../../../themes/interaction';
import type { TileProps } from '../registry';
import { StyledTile } from './Tile.styled';
import Icon from '../../base/icon/Icon';
import WifiQr from '../../popups/WifiQr';
import PartyQrPopup from '../../popups/musicAssistant/PartyQrPopup';
import { useT } from '../../../hooks/useHa';
import { useMusicDisplays, useMusicPlaying, useParty } from '../../../hooks/useMusicAssistant';
import { useTaps } from '../../../hooks/useTaps';

const StyledParty = styled(StyledTile)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${u(1)};
  cursor: pointer;
  ${({ theme }) => hoverable(theme.bubble.hover)}
  /* A double tap opens the code large: not a zoom. */
  touch-action: manipulation;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${u(0.5)};
    height: 100%;
    padding: ${u(0.8)};
    box-sizing: border-box;
  }

  /* Off: a button, as the entity tile is one. */
  .icon {
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    background: ${({ theme }) => theme.bubble.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    margin-top: auto;
    display: flex;
    flex-direction: column;
    gap: ${u(0.2)};
    min-width: 0;
  }

  .text > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .name {
    font-size: ${u(1.05)};
    font-weight: 600;
  }

  .state {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }

  /* On: the join code, as large as the tile allows, over a line saying what it is. */
  .code {
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .code > span {
    height: 100%;
    max-width: 100%;
    aspect-ratio: 1;
  }

  .scan {
    font-size: ${u(0.9)};
    font-weight: 600;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container (height < 10em) {
    .body {
      padding: ${u(0.5)};
    }

    .scan {
      display: none;
    }
  }
`;

/**
 * Music Assistant's party mode as a tile of its own: a tap starts the party,
 * and the join code then fills the tile, for scanning straight off the wall;
 * another tap ends it. A double tap shows the code large, with karaoke and the
 * Party dashboard on the TV. If you like, the tile is there only while Music
 * Assistant plays something (or a party is on).
 */
const PartyTile: React.FC<TileProps> = ({ tile }) => {
  const t = useT();
  const theme = useTheme();
  const { party, busy, error, setEnabled, setKaraoke } = useParty(tile.entity || undefined);
  const displays = useMusicDisplays();
  const playing = useMusicPlaying(tile.entity || undefined);
  const [open, setOpen] = useState(false);
  const name = tile.name || t('music_party');
  const on = party.enabled && Boolean(party.url);
  // A tap switches it, a double tap shows the code large.
  const tap = useTaps(
    () => {
      if (party.available && !busy) setEnabled(!party.enabled);
    },
    () => on && setOpen(true)
  );
  if (!on && !playing && tile.options.hide_when_idle === true) return null;
  const state = !party.available
    ? t('music_party_no_plugin')
    : busy
      ? t('music_party_switching')
      : error?.code === 'needs_token'
        ? t('music_party_needs_token')
        : error
          ? t('music_party_failed')
          : t('off');

  return (
    <>
      <StyledParty
        data-on={on}
        data-press
        style={{ '--on-color': theme.colors.warm } as React.CSSProperties}
        role='button'
        tabIndex={0}
        aria-label={on ? t('music_party_stop') : t('music_party_start')}
        data-tip={on ? t('music_party_stop') : t('music_party_start')}
        onClick={tap}
        onKeyDown={event => {
          if (event.key !== 'Enter' && event.key !== ' ') return;
          event.preventDefault();
          if (on) setOpen(true);
          else tap();
        }}
      >
        <div className='body'>
          {on ? (
            <>
              <div className='code'>
                <span>
                  <WifiQr payload={party.url!} icon='mdi:party-popper' />
                </span>
              </div>
              <span className='scan'>{busy ? t('music_party_switching') : t('music_party_scan')}</span>
            </>
          ) : (
            <>
              <span className='icon'>
                <Icon icon={tile.icon || 'mdi:party-popper'} />
              </span>
              <span className='text'>
                <span className='name'>{name}</span>
                <span className='state'>{state}</span>
              </span>
            </>
          )}
        </div>
      </StyledParty>
      {/* Beside the tile, not in it: its class rules would reach into the popup. */}
      <PartyQrPopup
        open={open && on}
        onClose={() => setOpen(false)}
        title={name}
        party={party}
        busy={busy}
        error={error}
        setEnabled={setEnabled}
        setKaraoke={setKaraoke}
        displays={displays}
      />
    </>
  );
};

export default memo(PartyTile);
