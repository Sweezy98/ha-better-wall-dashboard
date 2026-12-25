import { memo, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import { hoverable } from '../../../themes/interaction';
import type { TileProps } from '../registry';
import { StyledTile } from './Tile.styled';
import Icon from '../../base/icon/Icon';
import ApplianceArt from './appliance/ApplianceArt';
import AppliancePopup from '../../popups/appliance/AppliancePopup';
import { useHass } from '@hakit/core';
import { useLanguage, useT } from '../../../hooks/useHa';
import { useAppliance, type ApplianceView } from '../../../hooks/useAppliance';
import { formatTime } from '../../../lib/format';
import { formatDuration, type ApplianceKind } from '../../../lib/appliance';
import { APPLIANCE_ICONS, applianceColor, useApplianceState } from './appliance/applianceView';

const StyledAppliance = styled(StyledTile)`
  /* Asked how big it came out, in units (one to the em): see the end. */
  container-type: size;
  font-size: ${u(1)};
  cursor: pointer;
  ${({ theme }) => hoverable(theme.bubble.hover)}

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }

  .body {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: ${u(0.4)};
    height: 100%;
    padding: ${u(0.7)};
    box-sizing: border-box;
  }

  /* The picture takes what the words leave, and fits in it whatever its shape. */
  .art {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
  }

  .art > svg {
    position: absolute;
    inset: 0;
  }

  .text {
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

  .state[data-tone='on'] {
    color: var(--on-color);
  }

  /* Beside the picture, on a wider tile: what runs, how far, when it is done. */
  .details {
    display: none;
  }

  .details .row {
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    font-size: ${u(0.9)};
    color: ${({ theme }) => theme.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .details .row svg {
    flex: none;
    font-size: ${u(1.1)};
  }

  .details .row.warn {
    color: ${({ theme }) => theme.colors.warm};
  }

  .bar {
    height: ${u(0.45)};
    border-radius: ${u(0.3)};
    background: ${({ theme }) => theme.bubble.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--on-color);
    transition: width 1s ease;
  }

  /* The badge for supplies that run low, over the picture's corner. */
  .badge {
    position: absolute;
    top: ${u(0.6)};
    right: ${u(0.6)};
    width: ${u(2)};
    height: ${u(2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.15)};
    color: #1b1b1b;
    background: ${({ theme }) => theme.colors.warm};
  }

  /* Wide enough: the picture at the left, the words and the run beside it. */
  @container (width >= 18em) and (height < 22em) {
    .body {
      flex-direction: row;
      align-items: stretch;
      gap: ${u(0.9)};
    }

    .art {
      flex: 0 0 auto;
      width: 42%;
    }

    .side {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: ${u(0.5)};
    }

    .details {
      display: flex;
      flex-direction: column;
      gap: ${u(0.4)};
    }
  }

  /* Tall and wide: the words under the picture, and the run under them. */
  @container (width >= 18em) and (height >= 22em) {
    .details {
      display: flex;
      flex-direction: column;
      gap: ${u(0.4)};
    }
  }

  /* Small: tighter, and the name alone over the state. */
  @container (height < 10em) {
    .body {
      padding: ${u(0.5)};
      gap: ${u(0.2)};
    }

    .name {
      font-size: ${u(0.95)};
    }

    .state {
      font-size: ${u(0.85)};
    }
  }
`;

/** What its display reads: the time left, "End", or nothing while it is off. */
const readout = (view: ApplianceView): string => {
  if (view.status === 'finished') return 'End';
  if (view.status === 'off' || !view.online) return '';
  if (view.remaining !== null) return formatDuration(view.remaining);
  return view.status === 'ready' ? '--:--' : '';
};

/**
 * A dishwasher, washer or dryer as a tile: drawn as itself, with what it is
 * doing -- the time left on its display, the drum turning, the door open --
 * and under it its name and state. Wider, the program, its phase and when it
 * is done beside the picture. A tap opens the details.
 */
const ApplianceTile: React.FC<TileProps & { kind: ApplianceKind }> = ({ tile, kind: fallback }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const view = useAppliance(tile.entity || undefined, fallback);
  // The appliance's own name, as its device is called.
  const device = useHass(state => {
    const id = state.entitiesRegistryDisplay[tile.entity]?.device_id;
    const found = id ? state.devices[id] : undefined;
    return found?.name_by_user || found?.name || undefined;
  });
  const [open, setOpen] = useState(false);
  const state = useApplianceState(view);
  const color = applianceColor(view.status, theme);
  const lit = view.busy || view.status === 'finished' || view.status === 'attention';
  const name = tile.name || device || t(`tile_${view.kind}`);
  const needs = view.low.length > 0 || view.warnings.length > 0;

  return (
    <>
      <StyledAppliance
        data-on={lit}
        data-press
        style={{ '--on-color': color } as React.CSSProperties}
        role='button'
        tabIndex={0}
        aria-label={name}
        onClick={() => (view.entities || view.plug) && setOpen(true)}
        onKeyDown={event => {
          if (!(view.entities || view.plug) || event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        <div className='body'>
          <div className='art'>
            <ApplianceArt
              kind={view.kind}
              status={view.online ? view.status : 'off'}
              doorOpen={view.doorOpen}
              progress={view.busy ? view.progress : null}
              readout={readout(view)}
              color={color}
              label={`${name}: ${state}`}
            />
          </div>
          <div className='side'>
            <div className='text'>
              <span className='name'>{name}</span>
              <span className='state' data-tone={lit ? 'on' : undefined}>
                {state}
              </span>
            </div>
            <div className='details'>
              {view.program && (
                <span className='row'>
                  <Icon icon='mdi:format-list-bulleted' />
                  {[view.program, view.phase].filter(Boolean).join(' · ')}
                </span>
              )}
              {view.at && view.busy && (
                <span className='row'>
                  <Icon icon='mdi:flag-checkered' />
                  {t('appliance_done_at', { time: formatTime(view.at, language) })}
                </span>
              )}
              {view.busy && view.progress !== null && (
                <div className='bar' role='progressbar' aria-valuenow={view.progress} aria-valuemin={0} aria-valuemax={100}>
                  <span style={{ width: `${view.progress}%` }} />
                </div>
              )}
              {view.low.map(item => (
                <span key={item} className='row warn'>
                  <Icon icon='mdi:alert-circle-outline' />
                  {t(`appliance_low_${item}`)}
                </span>
              ))}
            </div>
          </div>
        </div>
        {needs && (
          <span className='badge' data-tip={t('appliance_needs_care')}>
            <Icon icon='mdi:exclamation-thick' />
          </span>
        )}
      </StyledAppliance>
      {/* Beside the tile, not in it: its class rules would reach into the popup. */}
      {(view.entities || view.plug) && (
        <AppliancePopup
          open={open}
          onClose={() => setOpen(false)}
          view={view}
          name={name}
          state={state}
          color={color}
          icon={tile.icon || APPLIANCE_ICONS[view.kind]}
        />
      )}
    </>
  );
};

export const DishwasherTile = memo((props: TileProps) => <ApplianceTile {...props} kind='dishwasher' />);
export const WasherTile = memo((props: TileProps) => <ApplianceTile {...props} kind='washer' />);
export const DryerTile = memo((props: TileProps) => <ApplianceTile {...props} kind='dryer' />);
