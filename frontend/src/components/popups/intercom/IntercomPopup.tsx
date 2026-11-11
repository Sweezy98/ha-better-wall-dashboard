import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Popup from '../../base/popup/Popup';
import Bubble from '../../base/bubble/Bubble';
import Icon from '../../base/icon/Icon';
import { StyledFacts } from '../WeatherFacts.styled';
import { useCallService, useEntity, useHassUrl, useLanguage, useT } from '../../../hooks/useHa';
import { useArmed } from '../../../hooks/useArmed';
import { useDoorName } from '../../../hooks/useIntercom';
import { useTick } from '../../../hooks/useNow';
import { formatRelative, missingState, toNumber } from '../../../lib/format';
import { stateTime, streamUrl, wifiBarsIcon, type IntercomEntities } from '../../../lib/intercom';
import type { TranslationKey } from '../../../lib/i18n';

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1)};

  /* The picture beside the doors and buttons, or over them where narrow. */
  .top {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${u(22)}, 1fr));
    gap: ${u(1)};
    align-items: start;
  }

  .view {
    position: relative;
    aspect-ratio: 3 / 2;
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
    top: ${u(0.6)};
    left: ${u(0.6)};
    padding: ${u(0.15)} ${u(0.6)};
    border-radius: ${u(0.6)};
    background: ${({ theme }) => theme.colors.alert};
    color: #fff;
    font-size: ${u(0.8)};
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  h3 {
    margin: 0;
    font-size: ${u(1.14)};
    font-weight: 600;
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

/** One of the intercom's switches, toggled. */
const SwitchBubble: React.FC<{ entityId: string; label: TranslationKey; icon: string; offIcon: string }> = ({
  entityId,
  label,
  icon,
  offIcon,
}) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const callService = useCallService();
  const on = entity?.state === 'on';
  const missing = missingState(entity?.state);
  return (
    <Bubble
      name={t(label)}
      state={missing ? t(missing) : on ? t('on') : t('off')}
      icon={on ? icon : offIcon}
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
 */
const CameraView: React.FC<{ camera: string }> = ({ camera }) => {
  const t = useT();
  const entity = useEntity(camera);
  const join = useHassUrl();
  const stream = streamUrl(entity?.attributes.entity_picture as string | undefined);
  const url = stream && join ? join(stream) : stream;
  return (
    <div className='view'>
      {url ? <img src={url} alt='' /> : t('intercom_no_picture')}
      {entity?.state === 'streaming' && <span className='live'>{t('intercom_live')}</span>}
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

const Facts: React.FC<{ entities: IntercomEntities }> = ({ entities }) => {
  const t = useT();
  const lastCall = useWhen(entities.lastCall ?? entities.doorbell);
  const lastOpening = useWhen(entities.lastOpening);
  const wifi = useEntity(entities.wifi);
  const connection = useEntity(entities.connection);
  const bars = toNumber(wifi?.state);
  const facts = [
    { icon: 'mdi:doorbell', label: t('intercom_last_call'), value: lastCall ?? t('intercom_never') },
    entities.lastOpening && { icon: 'mdi:door-open', label: t('intercom_last_opening'), value: lastOpening ?? t('intercom_never') },
    entities.wifi && { icon: wifiBarsIcon(bars), label: t('intercom_wifi'), value: bars === null ? '–' : `${bars} / 4` },
    entities.connection && {
      icon: connection?.state === 'off' ? 'mdi:lan-disconnect' : 'mdi:lan-connect',
      label: t('intercom_connection'),
      value: connection?.state === 'off' ? t('intercom_offline') : t('intercom_online'),
    },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];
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

const SWITCHES: { role: 'dnd' | 'notifications' | 'photoCaller' | 'ringPreview'; label: TranslationKey; icon: string; offIcon: string }[] =
  [
    { role: 'dnd', label: 'intercom_dnd', icon: 'mdi:bell-off', offIcon: 'mdi:bell' },
    { role: 'notifications', label: 'intercom_notifications', icon: 'mdi:bell-ring', offIcon: 'mdi:bell-off-outline' },
    { role: 'photoCaller', label: 'intercom_photo_caller', icon: 'mdi:camera', offIcon: 'mdi:camera-off' },
    { role: 'ringPreview', label: 'intercom_ring_preview', icon: 'mdi:cctv', offIcon: 'mdi:cctv-off' },
  ];

interface IntercomPopupProps {
  open: boolean;
  onClose: () => void;
  entities: IntercomEntities;
  name: string;
  subtitle: string;
  ringing: boolean;
}

/**
 * A Fermax Blue intercom up close: the camera, the doors, its buttons, how
 * it is, and its switches.
 */
const IntercomPopup: React.FC<IntercomPopupProps> = ({ open, onClose, entities, name, subtitle, ringing }) => {
  const t = useT();
  const theme = useTheme();
  const camera = useEntity(entities.camera);
  const streaming = camera?.state === 'streaming';
  const switches = SWITCHES.filter(item => entities[item.role]);
  return (
    <Popup
      open={open}
      onClose={onClose}
      title={name}
      subtitle={subtitle}
      icon='mdi:doorbell-video'
      iconColor={ringing ? theme.colors.warm : undefined}
      glow={ringing ? theme.colors.warm : undefined}
      width={64}
    >
      <StyledBody>
        <div className='top'>
          <CameraView camera={entities.camera} />
          <div>
            <section>
              {entities.doors.length > 0 && (
                <>
                  <h3>{t('intercom_doors')}</h3>
                  <div className='buttons'>
                    {entities.doors.map(door => (
                      <DoorBubble key={door} entityId={door} camera={entities.camera} />
                    ))}
                  </div>
                </>
              )}
              <h3>{t('intercom_camera')}</h3>
              <div className='buttons'>
                {entities.preview && (
                  <ActionBubble
                    entityId={entities.preview}
                    label='intercom_live_view'
                    icon='mdi:cctv'
                    state={streaming ? t('intercom_live') : t('intercom_live_view_hint')}
                  />
                )}
                {/* The intercom only takes the change inside a session. */}
                {entities.videoSource && streaming && (
                  <ActionBubble entityId={entities.videoSource} label='intercom_next_camera' icon='mdi:camera-switch' />
                )}
                {entities.f1 && <ActionBubble entityId={entities.f1} label='intercom_f1' icon='mdi:gesture-tap-button' />}
                {entities.callGuard && (
                  <ActionBubble entityId={entities.callGuard} label='intercom_call_guard' icon='mdi:shield-account' confirm />
                )}
              </div>
            </section>
          </div>
        </div>
        <Facts entities={entities} />
        {switches.length > 0 && (
          <section>
            <h3>{t('settings')}</h3>
            <div className='buttons'>
              {switches.map(item => (
                <SwitchBubble key={item.role} entityId={entities[item.role]!} label={item.label} icon={item.icon} offIcon={item.offIcon} />
              ))}
            </div>
          </section>
        )}
      </StyledBody>
    </Popup>
  );
};

export default IntercomPopup;
