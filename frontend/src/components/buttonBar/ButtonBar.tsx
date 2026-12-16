import { memo, useCallback, useState } from 'react';
import styled from 'styled-components';
import { tileButton, tileSurface } from '../library/tiles/Tile.styled';
import { u } from '../../themes/default.theme';
import type { BarButton } from '../../config/types';
import Icon from '../base/icon/Icon';
import Popup from '../base/popup/Popup';
import TileGrid from '../library/TileGrid';
import IntercomPopup from '../popups/intercom/IntercomPopup';
import MusicAssistantPopup from '../popups/musicAssistant/MusicAssistantPopup';
import { useMusicAssistant } from '../../hooks/useMusicAssistant';
import { useT } from '../../hooks/useHa';
import { useIntercomStatus, useRingPopup } from '../../hooks/useIntercom';
import { intercomHidden } from '../../lib/intercom';

const StyledButtonBarContainer = styled.nav<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
  column-gap: ${u(0.7)};
  height: ${u(3.2)};
`;

/** The reference config's bottom buttons: a 20 pt icon, the name centred. */
const StyledBarButton = styled.button`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-width: 0;
  padding: 0 ${u(1)} 0 ${u(3.4)};
  ${tileSurface}
  ${tileButton}
  font-size: ${u(1.15)};

  .icon {
    position: absolute;
    left: ${u(1.4)};
    font-size: ${u(1.8)};
  }

  .name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const StyledEmpty = styled.p`
  color: ${({ theme }) => theme.text.secondary};
  text-align: center;
  padding: ${u(2)} 0;
`;

/** The popup grid: as many rows as the tiles need, each cell square-ish. */
const StyledPopupGrid = styled.div<{ $rows: number }>`
  height: ${({ $rows }) => u($rows * 8)};
  max-height: 60dvh;
`;

const ButtonPopupContent: React.FC<{ button: BarButton }> = ({ button }) => {
  const t = useT();
  if (!button.tiles.length) return <StyledEmpty>{t('empty_popup')}</StyledEmpty>;
  const cells = button.tiles.reduce((sum, tile) => sum + tile.w * tile.h, 0);
  const rows = Math.max(1, Math.ceil(cells / button.columns));
  return (
    <StyledPopupGrid $rows={rows}>
      <TileGrid tiles={button.tiles} columns={button.columns} rows={rows} square={false} />
    </StyledPopupGrid>
  );
};

interface ButtonPopupProps {
  button: BarButton;
  open: boolean;
  onClose: () => void;
}

const TilesPopup: React.FC<ButtonPopupProps> = ({ button, open, onClose }) => (
  <Popup open={open} onClose={onClose} title={button.name} icon={button.icon} width={Math.max(50, button.columns * 14)}>
    <ButtonPopupContent button={button} />
  </Popup>
);

/**
 * An intercom's own popup, straight from the button rather than through a
 * tile in between; and, unless the button says otherwise, on a ring too --
 * the button is always there to hear one, a tile in a closed popup is not.
 */
const IntercomButtonPopup: React.FC<ButtonPopupProps> = ({ button, open, onClose }) => {
  const t = useT();
  const status = useIntercomStatus(button.entity || undefined);
  const ring = useRingPopup(status, button.open_on_ring !== false);
  const close = () => {
    ring.close();
    onClose();
  };
  if (!status.entities) {
    return (
      <Popup open={open} onClose={onClose} title={button.name} icon={button.icon}>
        <StyledEmpty>{t('not_found')}</StyledEmpty>
      </Popup>
    );
  }
  return (
    <IntercomPopup
      open={open || ring.shown}
      onClose={close}
      entities={status.entities}
      name={button.name || status.name || status.entities.camera}
      subtitle={status.state}
      ringing={status.ringing}
      hide={intercomHidden(button.intercom_hide)}
    />
  );
};

/** Music Assistant's details straight from the button, for the player it names. */
const MusicButtonPopup: React.FC<ButtonPopupProps> = ({ button, open, onClose }) => {
  const t = useT();
  const music = useMusicAssistant(button.id, button.entity ?? '');
  if (!button.entity) {
    return (
      <Popup open={open} onClose={onClose} title={button.name} icon={button.icon}>
        <StyledEmpty>{t('not_found')}</StyledEmpty>
      </Popup>
    );
  }
  return <MusicAssistantPopup open={open} onClose={onClose} name={button.name || t('tile_music_assistant')} music={music} />;
};

const ButtonBar: React.FC<{ buttons: BarButton[] }> = ({ buttons }) => {
  const [open, setOpen] = useState<string | null>(null);
  const close = useCallback(() => setOpen(null), []);
  if (!buttons.length) return null;
  return (
    <StyledButtonBarContainer $count={buttons.length} data-bounce>
      {buttons.map(button => (
        <StyledBarButton key={button.id} type='button' onClick={() => setOpen(button.id)}>
          {button.icon && <Icon className='icon' icon={button.icon} />}
          <span className='name'>{button.name}</span>
        </StyledBarButton>
      ))}
      {buttons.map(button => {
        const ButtonPopup =
          button.opens === 'intercom' ? IntercomButtonPopup : button.opens === 'music_assistant' ? MusicButtonPopup : TilesPopup;
        return <ButtonPopup key={button.id} button={button} open={open === button.id} onClose={close} />;
      })}
    </StyledButtonBarContainer>
  );
};

export default memo(ButtonBar);
