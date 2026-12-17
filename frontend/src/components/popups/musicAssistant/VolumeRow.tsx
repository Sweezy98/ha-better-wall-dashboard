import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../../themes/default.theme';
import { pressable } from '../../../themes/interaction';
import Icon from '../../base/icon/Icon';
import { useCallService, useEntity, useT } from '../../../hooks/useHa';
import { fractionAlong, useDragValue } from '../../../hooks/useDragValue';
import { mediaFeatures, playerOn, volumeIcon } from '../../../lib/media';
import type { Volume } from '../../../hooks/useMedia';

const STEPS = 16;

/**
 * The volume as one row under a player's controls, where the volume card
 * would take a screen's height of its own: mute, the steps to drag or tap,
 * and the level. A player that only steps gets quieter and louder instead.
 */
const StyledRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${u(0.6)};

  button {
    flex: 0 0 auto;
    width: ${u(2.6)};
    height: ${u(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.3)};
    color: ${({ theme }) => theme.text.secondary};
    background-color: ${({ theme }) => theme.bubble.icon};
    ${({ theme }) => pressable(theme.bubble.hover, theme.bubble.pressed)}
  }

  button[aria-pressed='true'] {
    color: ${({ theme }) => theme.colors.accent};
  }

  button:disabled {
    opacity: 0.35;
  }

  .steps {
    flex: 1 1 auto;
    display: grid;
    grid-template-columns: repeat(${STEPS}, minmax(0, 1fr));
    gap: ${u(0.2)};
    height: ${u(0.8)};
    /* A finger's height to land on, the steps drawn in its middle. */
    padding: ${u(0.9)} 0;
    box-sizing: content-box;
    cursor: pointer;
    touch-action: none;
  }

  .steps[data-disabled='true'] {
    cursor: default;
  }

  .steps span {
    border-radius: ${u(0.2)};
    background: ${({ theme }) => theme.bubble.header};
    transition: background 0.2s ease;
  }

  .steps span[data-lit='true'] {
    background: ${({ theme }) => theme.colors.accent};
  }

  .level {
    flex: 0 0 auto;
    min-width: ${u(3.4)};
    text-align: right;
    font-size: ${u(0.95)};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: ${({ theme }) => theme.text.secondary};
  }

  .level.stretch {
    flex: 1 1 auto;
    text-align: center;
  }
`;

const VolumeRow: React.FC<{ entityId: string; volume: Volume }> = ({ entityId, volume }) => {
  const t = useT();
  const player = useEntity(entityId);
  const callService = useCallService();
  const can = mediaFeatures(player?.attributes.supported_features);
  const on = playerOn(player);
  const call = (service: string, data?: Record<string, unknown>) =>
    void callService('media_player', service, data, { entity_id: entityId });
  const settable = on && can.volumeSet;
  const drag = useDragValue<HTMLDivElement, number>(
    (event, box) => fractionAlong(event, box, 'x'),
    level => settable && call('volume_set', { volume_level: Math.round(level * 100) / 100 }),
    player?.attributes.volume_level
  );
  const level = drag.value ?? volume.level ?? 0;
  const lit = on ? Math.round(level * STEPS) : 0;
  const text = !on ? t('off') : volume.muted ? t('media_muted') : volume.text;
  return (
    <StyledRow aria-label={t('media_volume')}>
      <button
        type='button'
        aria-label={t('media_mute')}
        data-tip={t('media_mute')}
        aria-pressed={volume.muted}
        disabled={!on || !can.volumeMute}
        onClick={() => call('volume_mute', { is_volume_muted: !volume.muted })}
      >
        <Icon icon={volume.muted ? 'mdi:volume-off' : volumeIcon(volume.level, volume.muted)} />
      </button>
      {can.volumeSet ? (
        <>
          <div className='steps' ref={settable ? drag.ref : undefined} data-disabled={!settable} aria-hidden='true'>
            {Array.from({ length: STEPS }, (_, index) => (
              <span key={index} data-lit={index < lit} />
            ))}
          </div>
          <span className='level'>{text}</span>
        </>
      ) : (
        <>
          <button type='button' aria-label={t('media_volume_down')} disabled={!on || !can.volumeStep} onClick={() => call('volume_down')}>
            <Icon icon='mdi:volume-minus' />
          </button>
          <span className='level stretch'>{text}</span>
          <button type='button' aria-label={t('media_volume_up')} disabled={!on || !can.volumeStep} onClick={() => call('volume_up')}>
            <Icon icon='mdi:volume-plus' />
          </button>
        </>
      )}
    </StyledRow>
  );
};

export default memo(VolumeRow);
