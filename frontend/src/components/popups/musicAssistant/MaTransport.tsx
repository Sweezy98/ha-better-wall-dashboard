import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../../themes/default.theme';
import { pressable } from '../../../themes/interaction';
import Icon from '../../base/icon/Icon';
import { useT } from '../../../hooks/useHa';
import type { MusicAssistantState, NowPlaying } from '../../../hooks/useMusicAssistant';

const StyledPills = styled.div`
  display: flex;
  gap: ${u(0.6)};

  button {
    flex: 1 1 0;
    min-width: 0;
    height: ${u(2.8)};
    border-radius: ${u(1.4)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    font-variant-numeric: tabular-nums;
    background-color: ${({ theme }) => theme.bubble.icon};
    ${({ theme }) => pressable(theme.bubble.hover, theme.bubble.pressed)}
  }
`;

/**
 * A player Home Assistant does not show, worked through Music Assistant:
 * previous, play or pause and next -- and, with `volume`, quieter and louder.
 */
const MaTransport: React.FC<{ music: MusicAssistantState; now: NowPlaying; volume?: boolean; className?: string }> = ({
  music,
  now,
  volume = false,
  className,
}) => {
  const t = useT();
  const id = music.target?.player_id;
  if (!id) return null;
  const send = (command: string) => void music.command(command, { player_id: id });
  return (
    <div className={className} style={{ display: 'flex', flexDirection: 'column', gap: 'inherit' }}>
      <StyledPills>
        <button type='button' aria-label={t('media_previous')} data-tip={t('media_previous')} onClick={() => send('players/cmd/previous')}>
          <Icon icon='mdi:skip-previous' />
        </button>
        <button
          type='button'
          aria-label={now.playing ? t('media_pause') : t('media_play')}
          data-tip={now.playing ? t('media_pause') : t('media_play')}
          onClick={() => send('players/cmd/play_pause')}
        >
          <Icon icon={now.playing ? 'mdi:pause' : 'mdi:play'} />
        </button>
        <button type='button' aria-label={t('media_next')} data-tip={t('media_next')} onClick={() => send('players/cmd/next')}>
          <Icon icon='mdi:skip-next' />
        </button>
      </StyledPills>
      {volume && (
        <StyledPills>
          <button type='button' aria-label={t('media_volume_down')} onClick={() => send('players/cmd/volume_down')}>
            <Icon icon='mdi:volume-minus' />
          </button>
          <button type='button' aria-label={t('media_volume')} disabled>
            {now.volume === null ? '–' : `${Math.round(now.volume * 100)} %`}
          </button>
          <button type='button' aria-label={t('media_volume_up')} onClick={() => send('players/cmd/volume_up')}>
            <Icon icon='mdi:volume-plus' />
          </button>
        </StyledPills>
      )}
    </div>
  );
};

export default memo(MaTransport);
