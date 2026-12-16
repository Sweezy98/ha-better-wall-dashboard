import { memo, useCallback, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { useHass } from '@hakit/core';
import { u } from '../../../themes/default.theme';
import Popup from '../../base/popup/Popup';
import Bubble from '../../base/bubble/Bubble';
import WifiQr from '../WifiQr';
import ChoicePopup from '../media/ChoicePopup';
import { useCallService, useConnection, useT } from '../../../hooks/useHa';
import { partyCardPng } from '../../../lib/castQr';

const StyledParty = styled.div`
  display: grid;
  grid-template-columns: ${u(22)} minmax(0, 1fr);
  gap: ${u(1.6)};
  align-items: center;

  .code {
    width: ${u(22)};
    height: ${u(22)};
    padding: ${u(1)};
    border-radius: ${u(1.2)};
    background: ${({ theme }) => theme.bubble.background};
    box-sizing: border-box;
  }

  .words {
    display: flex;
    flex-direction: column;
    gap: ${u(0.9)};
    min-width: 0;
  }

  .lead {
    font-size: ${u(1.5)};
    font-weight: 700;
  }

  .hint {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .link {
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.muted};
    word-break: break-all;
  }

  .status {
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

/** The cast devices of the house: Google Cast's media players. */
function useCastPlayers(): { id: string; name: string }[] {
  const list = useHass(state =>
    Object.keys(state.entities)
      .filter(id => id.startsWith('media_player.') && state.entitiesRegistryDisplay[id]?.platform === 'cast')
      .filter(id => state.entities[id]?.state !== 'unavailable')
      .map(id => `${id}\t${String(state.entities[id]?.attributes.friendly_name ?? id)}`)
      .join('\n')
  );
  return list
    .split('\n')
    .filter(Boolean)
    .map(line => {
      const [id, name] = line.split('\t');
      return { id, name };
    });
}

/**
 * Sends the join code to a TV: drawn here as a picture, kept by the
 * integration, and played on the cast device as an image.
 */
function useCastCode(url: string) {
  const t = useT();
  const connection = useConnection();
  const callService = useCallService();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const cast = useCallback(
    async (player: string) => {
      if (!connection) return;
      setStatus('sending');
      try {
        const image = partyCardPng(url, t('music_party_cast_title'), [t('music_party_cast_line')]);
        const { path } = await connection.sendMessagePromise<{ path: string }>({ type: 'better_wall_dashboard/cast_image', image });
        await callService('media_player', 'play_media', { media_content_id: path, media_content_type: 'image/png' }, { entity_id: player });
        setStatus('sent');
      } catch {
        setStatus('failed');
      }
    },
    [connection, callService, url, t]
  );
  return { status, cast };
}

/**
 * The party's join code, as large as the popup allows: guests point their
 * phone at the tablet, or at the TV it was cast to.
 */
const PartyQrPopup: React.FC<{ open: boolean; onClose: () => void; url: string; title: string }> = ({ open, onClose, url, title }) => {
  const t = useT();
  const theme = useTheme();
  const players = useCastPlayers();
  const { status, cast } = useCastCode(url);
  const [choosing, setChoosing] = useState(false);
  const close = useCallback(() => setChoosing(false), []);
  return (
    <Popup open={open} onClose={onClose} title={title} icon='mdi:party-popper' iconColor={theme.colors.warm} width={58}>
      <StyledParty>
        <div className='code'>
          <WifiQr payload={url} icon='mdi:party-popper' />
        </div>
        <div className='words'>
          <span className='lead'>{t('music_party_scan')}</span>
          <span className='hint'>{t('music_party_scan_hint')}</span>
          <span className='link'>{url}</span>
          {players.length > 0 && (
            <Bubble
              name={t('music_party_cast')}
              state={
                status === 'sending'
                  ? t('music_party_casting')
                  : status === 'sent'
                    ? t('music_party_cast_sent')
                    : status === 'failed'
                      ? t('music_party_cast_failed')
                      : t('music_party_cast_hint')
              }
              icon='mdi:cast'
              iconColor={status === 'sent' ? theme.colors.success : status === 'failed' ? theme.colors.alert : undefined}
              onClick={players.length === 1 ? () => void cast(players[0].id) : () => setChoosing(true)}
            />
          )}
        </div>
      </StyledParty>
      <ChoicePopup
        open={choosing}
        onClose={close}
        title={t('music_party_cast')}
        icon='mdi:cast'
        options={players.map(player => player.id)}
        current={undefined}
        label={id => players.find(player => player.id === id)?.name ?? id}
        onChoose={id => void cast(id)}
      />
    </Popup>
  );
};

export default memo(PartyQrPopup);
