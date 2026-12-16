import { useEffect, useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { pressable } from '../../../themes/interaction';
import Popup from '../../base/popup/Popup';
import Bubble from '../../base/bubble/Bubble';
import Icon from '../../base/icon/Icon';
import { StyledFacts } from '../WeatherFacts.styled';
import { useCallService, useEntity, useHassUrl, useLanguage, useT } from '../../../hooks/useHa';
import { useArmed } from '../../../hooks/useArmed';
import { useDoorName } from '../../../hooks/useIntercom';
import { useTick } from '../../../hooks/useNow';
import { formatRelative, missingState, toNumber } from '../../../lib/format';
import { isWaking, stateTime, streamUrl, wifiBarsIcon, type IntercomEntities, type IntercomHidden } from '../../../lib/intercom';
import type { TranslationKey } from '../../../lib/i18n';

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1)};

  /* The camera as large as the popup is wide: who is at the door is the point. */
  .view {
    position: relative;
    aspect-ratio: 16 / 9;
    border-radius: ${u(1)};
    overflow: hidden;
    background: ${({ theme }) => theme.bubble.background};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.text.muted};
    font-size: ${u(0.95)};
  }

  .view img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .view .live {
    position: absolute;
    top: ${u(0.8)};
    left: ${u(0.8)};
    padding: ${u(0.15)} ${u(0.6)};
    border-radius: ${u(0.6)};
    background: ${({ theme }) => theme.colors.alert};
    color: #fff;
    font-size: ${u(0.8)};
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  /* The one button over the picture, in its top right corner: the next camera
     while it streams, waking it again once it has gone back to sleep. */
  .view .corner {
    position: absolute;
    top: ${u(0.8)};
    right: ${u(0.8)};
    width: ${u(3.6)};
    height: ${u(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.7)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.45);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
    ${({ theme }) => pressable('rgba(0, 0, 0, 0.6)', theme.bubble.pressed)}
  }

  .view .waking {
    position: absolute;
    top: ${u(0.8)};
    right: ${u(0.8)};
    width: ${u(3.6)};
    height: ${u(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.7)};
    color: #fff;
    background-color: rgba(0, 0, 0, 0.45);
  }

  .view .waking svg {
    animation: intercom-spin 1.2s linear infinite;
  }

  @keyframes intercom-spin {
    to {
      transform: rotate(360deg);
    }
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  .doors {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${u(15)}, 1fr));
    gap: ${u(0.6)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${u(15)}, 1fr));
    gap: ${u(0.6)};
  }
`;

/** A button of the intercom's pressed: a door opened, the camera woken. */
function usePress(entityId: string | undefined) {
  const callService = useCallService();
  return () => {
    if (entityId) void callService('button', 'press', undefined, { entity_id: entityId });
  };
}

/** One door, opened on a second tap: a brush against the tablet must not let anybody in. */
const DoorBubble: React.FC<{ entityId: string; camera: string }> = ({ entityId, camera }) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const name = useDoorName(entityId, camera);
  const { armed, press } = useArmed(usePress(entityId));
  // A button's state is when it was last pressed, "unknown" until then: only unavailable stops it.
  const unavailable = entity?.state === 'unavailable';
  return (
    <Bubble
      name={name}
      state={armed ? t('system_button_confirm') : unavailable ? t('unavailable') : undefined}
      icon={armed ? 'mdi:door-open' : 'mdi:door-closed-lock'}
      iconColor={armed ? theme.colors.warm : undefined}
      lit={armed}
      onClick={entity && !unavailable ? press : undefined}
    />
  );
};

/** A button of the intercom's own, by what it does rather than its name. */
const ActionBubble: React.FC<{ entityId: string; label: TranslationKey; icon: string; confirm?: boolean; state?: string }> = ({
  entityId,
  label,
  icon,
  confirm = false,
  state,
}) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const { armed, press } = useArmed(usePress(entityId), confirm);
  const unavailable = entity?.state === 'unavailable';
  return (
    <Bubble
      name={t(label)}
      state={armed ? t('system_button_confirm') : unavailable ? t('unavailable') : state}
      icon={icon}
      iconColor={armed ? theme.colors.warm : undefined}
      lit={armed}
      onClick={entity && !unavailable ? press : undefined}
    />
  );
};

/** Do not disturb, toggled: the one setting worth a tap at the door. */
const DndBubble: React.FC<{ entityId: string }> = ({ entityId }) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const callService = useCallService();
  const on = entity?.state === 'on';
  const missing = missingState(entity?.state);
  return (
    <Bubble
      name={t('intercom_dnd')}
      state={missing ? t(missing) : on ? t('on') : t('off')}
      icon={on ? 'mdi:bell-off' : 'mdi:bell'}
      iconColor={on ? theme.colors.accent : undefined}
      active={on}
      lit={on}
      onClick={entity && !missing ? () => void callService('switch', 'toggle', undefined, { entity_id: entityId }) : undefined}
    />
  );
};

/**
 * The camera, live while the intercom streams and its last picture
 * otherwise -- Home Assistant's MJPEG proxy serves both, and the
 * intercom's own wake-up bar while it wakes. Only while the popup is open:
 * closed, the image and its connection are gone.
 *
 * Opening it wakes the camera, so nobody has to ask; in its corner, the next
 * camera while it streams, a spinner while it wakes, and once the intercom
 * has let it sleep again, the button that wakes it.
 */
const CameraView: React.FC<{ entities: IntercomEntities }> = ({ entities }) => {
  const t = useT();
  const entity = useEntity(entities.camera);
  const preview = useEntity(entities.preview);
  const join = useHassUrl();
  const now = useTick(2000);
  const wake = usePress(entities.preview);
  const next = usePress(entities.videoSource);
  const stream = streamUrl(entity?.attributes.entity_picture as string | undefined);
  const url = stream && join ? join(stream) : stream;
  const streaming = entity?.state === 'streaming';
  const waking = !streaming && isWaking(preview?.state, now, entity?.last_changed);
  const canWake = Boolean(entities.preview) && preview?.state !== 'unavailable';

  // Mounted only while the popup is open: once per opening. An intercom that
  // already streams, or wakes, is left to it.
  const woken = useRef(false);
  useEffect(() => {
    if (woken.current || !canWake || streaming || waking) return;
    woken.current = true;
    wake();
  }, [canWake, streaming, waking, wake]);

  return (
    <div className='view'>
      {url ? <img src={url} alt='' /> : t('intercom_no_picture')}
      {streaming && <span className='live'>{t('intercom_live')}</span>}
      {/* The intercom only takes the change inside a session. */}
      {streaming && entities.videoSource && (
        <button type='button' className='corner' aria-label={t('intercom_next_camera')} data-tip={t('intercom_next_camera')} onClick={next}>
          <Icon icon='mdi:camera-switch' />
        </button>
      )}
      {waking && (
        <span className='waking' role='status' aria-label={t('intercom_waking')} data-tip={t('intercom_waking')}>
          <Icon icon='mdi:loading' />
        </span>
      )}
      {!streaming && !waking && canWake && (
        <button type='button' className='corner' aria-label={t('intercom_live_view')} data-tip={t('intercom_live_view')} onClick={wake}>
          <Icon icon='mdi:cctv' />
        </button>
      )}
    </div>
  );
};

/** When something last happened, as "5 minutes ago". */
const useWhen = (entityId: string | undefined): string | null => {
  const entity = useEntity(entityId);
  const language = useLanguage();
  const now = useTick(30_000);
  const time = stateTime(entity?.state);
  return time ? formatRelative(time, language, now) : null;
};

/** How it is connected, where not hidden: its Wi-Fi and its link to Fermax. */
const Facts: React.FC<{ entities: IntercomEntities; hide: IntercomHidden[] }> = ({ entities, hide }) => {
  const t = useT();
  const wifi = useEntity(entities.wifi);
  const connection = useEntity(entities.connection);
  const bars = toNumber(wifi?.state);
  const facts = [
    entities.wifi &&
      !hide.includes('wifi') && { icon: wifiBarsIcon(bars), label: t('intercom_wifi'), value: bars === null ? '–' : `${bars} / 4` },
    entities.connection &&
      !hide.includes('connection') && {
        icon: connection?.state === 'off' ? 'mdi:lan-disconnect' : 'mdi:lan-connect',
        label: t('intercom_connection'),
        value: connection?.state === 'off' ? t('intercom_offline') : t('intercom_online'),
      },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];
  if (facts.length === 0) return null;
  return (
    <StyledFacts>
      {facts.map(fact => (
        <div key={fact.label}>
          <Icon className='icon' icon={fact.icon} />
          <span className='label'>{fact.label}</span>
          <span className='value'>{fact.value}</span>
        </div>
      ))}
    </StyledFacts>
  );
};

/** The header's line: how it is -- "Rang 5 minutes ago" -- and when a door was last opened. */
const Subtitle: React.FC<{ state: string; lastOpening: string | undefined }> = ({ state, lastOpening }) => {
  const t = useT();
  const opened = useWhen(lastOpening);
  return <>{[state, opened && t('intercom_opened', { time: opened })].filter(Boolean).join(' · ')}</>;
};

interface IntercomPopupProps {
  open: boolean;
  onClose: () => void;
  entities: IntercomEntities;
  name: string;
  subtitle: string;
  ringing: boolean;
  /** What is left out: the F1 button, the concierge's, the Wi-Fi, the connection. */
  hide?: IntercomHidden[];
}

/**
 * A Fermax Blue intercom up close: the camera as large as it goes, woken as
 * it opens, the doors under it, and do not disturb with whichever of its
 * buttons and readings are not hidden. When it rang and was last opened
 * are in the header, once.
 */
const IntercomPopup: React.FC<IntercomPopupProps> = ({ open, onClose, entities, name, subtitle, ringing, hide = [] }) => {
  const t = useT();
  const theme = useTheme();
  const f1 = entities.f1 && !hide.includes('f1');
  const guard = entities.callGuard && !hide.includes('call_guard');
  const buttons = Boolean(entities.dnd || f1 || guard);
  return (
    <Popup
      open={open}
      onClose={onClose}
      title={name}
      subtitle={<Subtitle state={subtitle} lastOpening={entities.lastOpening} />}
      icon='mdi:doorbell-video'
      iconColor={ringing ? theme.colors.warm : undefined}
      glow={ringing ? theme.colors.warm : undefined}
      width={72}
    >
      <StyledBody>
        <CameraView entities={entities} />
        {entities.doors.length > 0 && (
          <div className='doors' aria-label={t('intercom_doors')}>
            {entities.doors.map(door => (
              <DoorBubble key={door} entityId={door} camera={entities.camera} />
            ))}
          </div>
        )}
        {buttons && (
          <div className='buttons'>
            {entities.dnd && <DndBubble entityId={entities.dnd} />}
            {f1 && <ActionBubble entityId={entities.f1!} label='intercom_f1' icon='mdi:gesture-tap-button' />}
            {guard && <ActionBubble entityId={entities.callGuard!} label='intercom_call_guard' icon='mdi:shield-account' confirm />}
          </div>
        )}
        <Facts entities={entities} hide={hide} />
      </StyledBody>
    </Popup>
  );
};

export default IntercomPopup;
