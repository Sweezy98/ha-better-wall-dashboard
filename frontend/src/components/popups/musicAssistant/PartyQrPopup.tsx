import { memo } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Popup from '../../base/popup/Popup';
import WifiQr from '../WifiQr';
import PartyControls from './PartyControls';
import { useT } from '../../../hooks/useHa';
import type { PartyError } from '../../../hooks/useMusicAssistant';
import type { PartyState } from '../../../lib/musicAssistant';

const StyledParty = styled.div`
  display: grid;
  grid-template-columns: ${u(24)} minmax(0, 1fr);
  gap: ${u(1.6)};
  align-items: start;

  .code {
    width: ${u(24)};
    height: ${u(24)};
    padding: ${u(1)};
    border-radius: ${u(1.2)};
    background: ${({ theme }) => theme.bubble.background};
    box-sizing: border-box;
  }

  .words {
    display: flex;
    flex-direction: column;
    gap: ${u(0.8)};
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
    font-size: ${u(0.8)};
    color: ${({ theme }) => theme.text.muted};
    word-break: break-all;
  }
`;

interface PartyQrPopupProps {
  open: boolean;
  onClose: () => void;
  title: string;
  party: PartyState;
  busy: boolean;
  error: PartyError | null;
  setEnabled: (enabled: boolean) => void;
  setKaraoke: (karaoke: boolean) => void;
  displays: string[];
}

/**
 * The party's join code, as large as the popup allows -- guests point their
 * phone at the tablet -- beside party mode's controls: karaoke, and the
 * Party dashboard on the TV.
 */
const PartyQrPopup: React.FC<PartyQrPopupProps> = ({ open, onClose, title, party, ...controls }) => {
  const t = useT();
  const theme = useTheme();
  return (
    <Popup open={open} onClose={onClose} title={title} icon='mdi:party-popper' iconColor={theme.colors.warm} width={60}>
      <StyledParty>
        <div className='code'>{party.url && <WifiQr payload={party.url} icon='mdi:party-popper' />}</div>
        <div className='words'>
          <span className='lead'>{t('music_party_scan')}</span>
          <span className='hint'>{t('music_party_scan_hint')}</span>
          {party.url && <span className='link'>{party.url}</span>}
          <PartyControls party={party} {...controls} code={false} />
        </div>
      </StyledParty>
    </Popup>
  );
};

export default memo(PartyQrPopup);
