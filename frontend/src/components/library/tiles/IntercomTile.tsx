import { memo, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { hoverable, pressable } from '../../../themes/interaction';
import type { TileProps } from '../registry';
import { StyledTile } from './Tile.styled';
import Icon from '../../base/icon/Icon';
import IntercomPopup from '../../popups/intercom/IntercomPopup';
import { useCallService, useEntity, useHassUrl, useLanguage, useT } from '../../../hooks/useHa';
import { useDoorName, useIntercom } from '../../../hooks/useIntercom';
import { useArmed } from '../../../hooks/useArmed';
import { useTick } from '../../../hooks/useNow';
import { formatRelative, missingState } from '../../../lib/format';
import { pressedInside } from '../../../lib/dom';
import { isRinging, stateTime } from '../../../lib/intercom';

const StyledIntercom = styled(StyledTile)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${u(1)};
  cursor: pointer;
  ${({ theme }) => hoverable(theme.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }

  /* The last visitor behind it all, darkened toward the text, as a media tile's art. */
  .picture {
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
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.1) 40%, rgba(0, 0, 0, 0.1) 60%, rgba(0, 0, 0, 0.7) 100%);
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

  .head {
    display: flex;
    align-items: center;
    gap: ${u(0.8)};
    min-width: 0;
    text-shadow: 0 1px ${u(0.4)} rgba(0, 0, 0, 0.5);
  }

  .icon {
    flex: none;
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    background: ${({ theme }) => theme.bubble.icon};
    color: ${({ theme }) => theme.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${u(0.3)};
    min-width: 0;
  }

  .name {
    font-size: ${u(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* The doors at the foot, as a cover tile's buttons. */
  .doors {
    margin-top: auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
    gap: ${u(0.5)};
  }

  .doors button {
    height: ${u(2.8)};
    min-width: 0;
    padding: 0 ${u(0.8)};
    border-radius: ${u(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${u(0.4)};
    font-size: ${u(0.95)};
    font-weight: 600;
    background-color: rgba(0, 0, 0, 0.3);
    box-shadow: inset 0 0 0 1px ${({ theme }) => theme.bubble.header};
    ${({ theme }) => pressable(theme.bubble.hover, theme.bubble.pressed)}
  }

  .doors button .door-icon {
    flex: none;
    font-size: ${u(1.35)};
  }

  .doors button span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .doors button[data-armed='true'] {
    color: ${({ theme }) => theme.colors.warm};
    background-color: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 16%, transparent);
  }

  /* Small: the doors by their icon alone, a size down. Last, so they win. */
  @container (width < 12em) {
    .doors button span {
      display: none;
    }
  }

  @container (height < 9.5em) {
    .body {
      padding: ${u(0.6)};
      gap: ${u(0.3)};
    }

    .doors button {
      height: ${u(2.2)};
    }
  }
`;

/** A door on the tile, opened on a second tap. */
const DoorButton: React.FC<{ entityId: string; camera: string }> = ({ entityId, camera }) => {
  const t = useT();
  const callService = useCallService();
  const entity = useEntity(entityId);
  const name = useDoorName(entityId, camera);
  const { armed, press } = useArmed(() => void callService('button', 'press', undefined, { entity_id: entityId }));
  return (
    <button
      type='button'
      data-armed={armed}
      aria-label={name}
      data-tip={armed ? t('system_button_confirm') : name}
      // A button is "unknown" until first pressed: only unavailable stops it.
      disabled={!entity || entity.state === 'unavailable'}
      onClick={press}
    >
      <Icon className='door-icon' icon={armed ? 'mdi:door-open' : 'mdi:door-closed-lock'} />
      <span>{armed ? t('intercom_tap_again') : name}</span>
    </button>
  );
};

/** The last visitor's picture, its address changed whenever the camera's state is written so a new one is fetched. */
function usePicture(cameraId: string | undefined): string | undefined {
  const camera = useEntity(cameraId);
  const join = useHassUrl();
  const picture = camera?.attributes.entity_picture as string | undefined;
  if (!picture || !camera) return undefined;
  const url = `${picture}${picture.includes('?') ? '&' : '?'}t=${encodeURIComponent(camera.last_updated)}`;
  return url.startsWith('/') && join ? join(url) : url;
}

/**
 * A Fermax Blue intercom, given its camera: the last visitor behind it, who
 * rang and when, and its doors at the foot. A tap opens the details, and so
 * does a ring unless the tile's options say otherwise.
 */
const IntercomTile: React.FC<TileProps> = ({ tile }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const entities = useIntercom(tile.entity || undefined);
  const camera = useEntity(tile.entity || undefined);
  const doorbell = useEntity(entities?.doorbell);
  const lastCall = useEntity(entities?.lastCall);
  const connection = useEntity(entities?.connection);
  const now = useTick(5000);
  const picture = usePicture(tile.options.hide_picture === true ? undefined : tile.entity || undefined);
  const [failed, setFailed] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  // A ring opens the details once: the one there when the tile came up, or
  // the one they were closed on, does not again.
  const ring = doorbell?.state;
  const [seenRing, setSeenRing] = useState(ring);
  const ringing = isRinging(ring, now);
  const shown = open || (tile.options.open_on_ring !== false && ringing && ring !== seenRing);
  const close = () => {
    setOpen(false);
    setSeenRing(ring);
  };

  const name = tile.name || (camera?.attributes.friendly_name as string | undefined) || tile.entity;
  const rang = stateTime(lastCall?.state ?? doorbell?.state);
  const missing = missingState(camera?.state);
  const state = !camera
    ? t('not_found')
    : connection?.state === 'off'
      ? t('intercom_offline')
      : ringing
        ? t('intercom_ringing')
        : camera.state === 'streaming'
          ? t('intercom_live')
          : missing
            ? t(missing)
            : rang
              ? t('intercom_rang', { time: formatRelative(rang, language, now) })
              : t('intercom_never');
  const lit = ringing || camera?.state === 'streaming';

  return (
    <>
      <StyledIntercom
        data-on={lit}
        data-press
        style={{ '--on-color': ringing ? theme.colors.warm : theme.colors.alert } as React.CSSProperties}
        role='button'
        tabIndex={0}
        aria-label={name}
        onClick={event => {
          if (!entities || pressedInside(event, 'button')) return;
          setOpen(true);
        }}
        onKeyDown={event => {
          if (!entities || event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        {picture && picture !== failed && <img className='picture' src={picture} alt='' onError={() => setFailed(picture)} />}
        {picture && picture !== failed && <div className='shade' />}
        <div className='body'>
          <div className='head'>
            <span className='icon'>
              <Icon icon={tile.icon || (ringing ? 'mdi:bell-ring' : 'mdi:doorbell-video')} />
            </span>
            <span className='text'>
              <span className='name'>{name}</span>
              <span className='state'>{state}</span>
            </span>
          </div>
          {entities && entities.doors.length > 0 && (
            <div className='doors'>
              {entities.doors.map(door => (
                <DoorButton key={door} entityId={door} camera={entities.camera} />
              ))}
            </div>
          )}
        </div>
      </StyledIntercom>
      {/* Beside the tile, not in it: its class rules would reach into the popup. */}
      {entities && <IntercomPopup open={shown} onClose={close} entities={entities} name={name} subtitle={state} ringing={ringing} />}
    </>
  );
};

export default memo(IntercomTile);
