import { memo, useCallback, useState } from 'react';
import { useHass } from '@hakit/core';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Popup from '../../base/popup/Popup';
import Bubble from '../../base/bubble/Bubble';
import Icon from '../../base/icon/Icon';
import ChoicePopup from '../media/ChoicePopup';
import ApplianceArt from '../../library/tiles/appliance/ApplianceArt';
import { StyledFacts } from '../WeatherFacts.styled';
import { domainIcon, useCallService, useEntity, useLanguage, useT } from '../../../hooks/useHa';
import { useArmed } from '../../../hooks/useArmed';
import type { ApplianceView } from '../../../hooks/useAppliance';
import { formatTime, missingState } from '../../../lib/format';
import { formatDuration, percent, programName, settingValue } from '../../../lib/appliance';
import { withoutDevice } from '../../../lib/intercom';
import PlugDetails from './PlugDetails';
import type { TranslationKey } from '../../../lib/i18n';

const StyledBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.1)};

  /* The appliance drawn at the left, how its run goes beside it. */
  .top {
    display: grid;
    grid-template-columns: ${u(13)} minmax(0, 1fr);
    gap: ${u(1.2)};
    align-items: center;
  }

  .picture {
    height: ${u(14)};
  }

  .run {
    display: flex;
    flex-direction: column;
    gap: ${u(0.5)};
    min-width: 0;
  }

  .program {
    font-size: ${u(1.5)};
    font-weight: 700;
  }

  .phase {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .bar {
    height: ${u(0.6)};
    border-radius: ${u(0.3)};
    background: ${({ theme }) => theme.bubble.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--appliance-color);
    transition: width 1s ease;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${u(0.6)};
  }

  h3 {
    margin: 0;
    font-size: ${u(1.05)};
    font-weight: 600;
    color: ${({ theme }) => theme.text.secondary};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${u(15)}, 1fr));
    gap: ${u(0.6)};
  }

  .warning {
    display: flex;
    align-items: center;
    gap: ${u(0.6)};
    padding: ${u(0.6)} ${u(0.8)};
    border-radius: ${u(1)};
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.colors.warm};
    background: color-mix(in srgb, ${({ theme }) => theme.colors.warm} 12%, transparent);
  }
`;

/**
 * An entity's name without its device's: "Hygiene Plus" rather than
 * "Siemens Dishwasher Hygiene Plus" -- the words it shares at the start with
 * a sibling of the same device.
 */
function ownName(friendly: string | undefined, sibling: string): string {
  if (!friendly) return '';
  return sibling ? withoutDevice(friendly, sibling) : friendly;
}

/** One of the appliance's buttons -- start, pause, resume, stop -- pressed; stop on a second tap. */
const PressBubble: React.FC<{ entityId: string; label: TranslationKey; icon: string; confirm?: boolean; color?: string }> = ({
  entityId,
  label,
  icon,
  confirm = false,
  color,
}) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const callService = useCallService();
  const { armed, press } = useArmed(() => void callService('button', 'press', undefined, { entity_id: entityId }), confirm);
  if (!entity || entity.state === 'unavailable') return null;
  return (
    <Bubble
      name={t(label)}
      state={armed ? t('system_button_confirm') : undefined}
      icon={icon}
      iconColor={armed ? theme.colors.warm : color}
      lit={armed}
      onClick={press}
    />
  );
};

/** An option for the next run, or the appliance's power: toggled, lit while on. */
const SwitchBubble: React.FC<{ entityId: string; device: string; label?: string; icon?: string }> = ({ entityId, device, label, icon }) => {
  const t = useT();
  const theme = useTheme();
  const entity = useEntity(entityId);
  const callService = useCallService();
  if (!entity || entity.state === 'unavailable') return null;
  const on = entity.state === 'on';
  const missing = missingState(entity.state);
  return (
    <Bubble
      name={label ?? ownName(entity.attributes.friendly_name as string | undefined, device)}
      state={missing ? t(missing) : on ? t('on') : t('off')}
      icon={icon ?? ((entity.attributes.icon as string | undefined) || domainIcon(entityId))}
      iconColor={on ? theme.colors.accent : undefined}
      active={on}
      lit={on}
      onClick={() => void callService('switch', 'toggle', undefined, { entity_id: entityId })}
    />
  );
};

/** The program for the next run: its name, and on a tap the appliance's list of them. */
const ProgramBubble: React.FC<{ entityId: string; disabled: boolean }> = ({ entityId, disabled }) => {
  const t = useT();
  const language = useLanguage();
  const entity = useEntity(entityId);
  const callService = useCallService();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  if (!entity || entity.state === 'unavailable') return null;
  const options = Array.isArray(entity.attributes.options) ? (entity.attributes.options as string[]) : [];
  const name = (key: string) => programName(key, language) ?? key;
  return (
    <>
      <Bubble
        name={t('appliance_program')}
        state={name(entity.state)}
        icon='mdi:format-list-bulleted'
        trailing={disabled ? undefined : <Icon icon='mdi:chevron-down' />}
        onClick={disabled ? undefined : () => setOpen(true)}
      />
      <ChoicePopup
        open={open}
        onClose={close}
        title={t('appliance_program')}
        icon='mdi:format-list-bulleted'
        options={options}
        current={entity.state}
        label={name}
        onChoose={option => void callService('select', 'select_option', { option }, { entity_id: entityId })}
      />
    </>
  );
};

/** A reading of the appliance's, as a fact: its state worded by `word`. */
function useFact(entityId: string | undefined, word?: (state: string) => string | undefined): string | undefined {
  const entity = useEntity(entityId);
  const state = entity?.state;
  if (!state || ['unknown', 'unavailable'].includes(state)) return undefined;
  return word ? word(state) : state;
}

const LEVELS: Record<string, TranslationKey> = {
  full: 'appliance_level_full',
  filled: 'appliance_level_full',
  nearly_empty: 'appliance_level_low',
  poor: 'appliance_level_low',
  empty: 'appliance_level_empty',
};

const Facts: React.FC<{ view: ApplianceView }> = ({ view }) => {
  const t = useT();
  const language = useLanguage();
  const entities = view.entities!;
  const level = (state: string) => (LEVELS[state] ? t(LEVELS[state]) : state);
  const pct = (state: string) => (percent(state) === null ? undefined : `${Math.round(percent(state)!)} %`);
  const setting = (state: string) => settingValue(state, language);
  const salt = useFact(entities.salt, level);
  const rinseAid = useFact(entities.rinseAid, level);
  const idos1 = useFact(entities.idos1, level);
  const idos2 = useFact(entities.idos2, level);
  const spin = useFact(entities.spin, setting);
  const temperature = useFact(entities.temperature, setting);
  const target = useFact(entities.dryingTarget, setting);
  const energy = useFact(entities.energy, pct);
  const water = useFact(entities.water, pct);
  const starts = useFact(entities.starts);
  const load = useFact(entities.load);
  const facts: { icon: string; label: string; value: string | undefined; warn?: boolean }[] = [
    { icon: 'mdi:shaker-outline', label: t('appliance_salt'), value: salt, warn: view.low.includes('salt') },
    { icon: 'mdi:water-outline', label: t('appliance_rinse_aid'), value: rinseAid, warn: view.low.includes('rinse_aid') },
    { icon: 'mdi:cup-water', label: 'i-DOS 1', value: idos1, warn: view.low.includes('idos1') },
    { icon: 'mdi:cup-water', label: 'i-DOS 2', value: idos2, warn: view.low.includes('idos2') },
    { icon: 'mdi:thermometer', label: t('appliance_temperature'), value: temperature },
    { icon: 'mdi:rotate-right', label: t('appliance_spin'), value: spin },
    { icon: 'mdi:tshirt-crew-outline', label: t('appliance_drying_target'), value: target },
    { icon: 'mdi:weight-kilogram', label: t('appliance_load'), value: load && `${load} kg` },
    { icon: 'mdi:lightning-bolt', label: t('appliance_energy'), value: energy },
    { icon: 'mdi:water', label: t('appliance_water'), value: water },
    { icon: 'mdi:counter', label: t('appliance_starts'), value: starts },
  ];
  const shown = facts.filter(fact => fact.value);
  if (shown.length === 0) return null;
  return (
    <StyledFacts>
      {shown.map(fact => (
        <div key={fact.label} style={fact.warn ? { color: 'var(--warn-color)' } : undefined}>
          <Icon className='icon' icon={fact.warn ? 'mdi:alert-circle-outline' : fact.icon} />
          <span className='label'>{fact.label}</span>
          <span className='value'>{fact.value}</span>
        </div>
      ))}
    </StyledFacts>
  );
};

/** A warning sensor that is on, by its own name. */
const Warning: React.FC<{ entityId: string; device: string }> = ({ entityId, device }) => {
  const entity = useEntity(entityId);
  return (
    <div className='warning'>
      <Icon icon='mdi:alert-outline' />
      <span>{ownName(entity?.attributes.friendly_name as string | undefined, device) || entityId}</span>
    </div>
  );
};

interface AppliancePopupProps {
  open: boolean;
  onClose: () => void;
  view: ApplianceView;
  name: string;
  /** How it is, as the tile says it. */
  state: string;
  color: string;
  icon: string;
}

/**
 * A dishwasher, washer or dryer up close: the run -- program, phase, how far
 * and when it is done -- then, from Home Connect, its buttons to start, pause
 * or stop it, the options for the next run, what it needs (salt, rinse aid,
 * detergent) and anything it warns of; or, for one behind a smart plug, its
 * power over the program it is taken for and what was learned of it.
 */
/**
 * What Home Connect adds to the run: warnings, the buttons to start, pause or
 * stop it, the options for the next run and the facts it reports.
 */
const HomeConnectParts: React.FC<{ view: ApplianceView }> = ({ view }) => {
  const t = useT();
  const theme = useTheme();
  const entities = view.entities!;
  const remoteStart = useEntity(entities.remoteStart);
  // A sibling to strip the device's name against, in every entity's name.
  const prefix = (useEntity(entities.operation)?.attributes.friendly_name as string | undefined) ?? '';
  // The options the appliance offers now: Home Connect has the others unavailable.
  const offered = useHass(state =>
    entities.options.filter(id => state.entities[id] && state.entities[id].state !== 'unavailable').join(' ')
  );
  const options = offered.split(' ').filter(Boolean);
  const startable = (view.status === 'ready' || view.status === 'off') && remoteStart?.state !== 'off';
  return (
    <>
      {view.warnings.map(id => (
        <Warning key={id} entityId={id} device={prefix} />
      ))}
      <section>
        <h3>{t('appliance_controls')}</h3>
        <div className='buttons'>
          {entities.power && <SwitchBubble entityId={entities.power} device={prefix} label={t('appliance_power')} icon='mdi:power' />}
          {entities.program && <ProgramBubble entityId={entities.program} disabled={view.busy} />}
          {entities.start && startable && (
            <PressBubble entityId={entities.start} label='appliance_start' icon='mdi:play' color={theme.colors.success} />
          )}
          {entities.pause && view.status === 'running' && (
            <PressBubble entityId={entities.pause} label='appliance_pause' icon='mdi:pause' />
          )}
          {entities.resume && view.status === 'paused' && (
            <PressBubble entityId={entities.resume} label='appliance_resume' icon='mdi:play' />
          )}
          {entities.abort && (view.busy || view.status === 'delayed') && (
            <PressBubble entityId={entities.abort} label='appliance_abort' icon='mdi:stop' confirm />
          )}
        </div>
      </section>
      {options.length > 0 && (
        <section>
          <h3>{t('appliance_options')}</h3>
          <div className='buttons'>
            {options.map(id => (
              <SwitchBubble key={id} entityId={id} device={prefix} />
            ))}
          </div>
        </section>
      )}
      <Facts view={view} />
    </>
  );
};

const AppliancePopup: React.FC<AppliancePopupProps> = ({ open, onClose, view, name, state, color, icon }) => {
  const t = useT();
  const theme = useTheme();
  const language = useLanguage();
  const subtitle = [state, view.busy && view.at ? t('appliance_done_at', { time: formatTime(view.at, language) }) : undefined]
    .filter(Boolean)
    .join(' · ');
  return (
    <Popup open={open} onClose={onClose} title={name} subtitle={subtitle} icon={icon} iconColor={view.busy ? color : undefined} width={64}>
      <StyledBody style={{ '--appliance-color': color, '--warn-color': theme.colors.warm } as React.CSSProperties}>
        <div className='top'>
          <div className='picture'>
            <ApplianceArt
              kind={view.kind}
              status={view.online ? view.status : 'off'}
              doorOpen={view.doorOpen}
              progress={view.busy ? view.progress : null}
              readout={view.remaining !== null ? formatDuration(view.remaining) : view.status === 'finished' ? 'End' : ''}
              color={color}
              label={`${name}: ${state}`}
            />
          </div>
          <div className='run'>
            <span className='program'>{view.program ?? state}</span>
            {view.phase && <span className='phase'>{view.phase}</span>}
            {view.busy && view.remaining !== null && (
              <span className='phase'>{t('appliance_left', { time: formatDuration(view.remaining) })}</span>
            )}
            {view.status === 'delayed' && view.at && (
              <span className='phase'>{t('appliance_starts_at', { time: formatTime(view.at, language) })}</span>
            )}
            {view.progress !== null && (
              <div className='bar' role='progressbar' aria-valuenow={view.progress} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${view.progress}%` }} />
              </div>
            )}
          </div>
        </div>
        {view.plug ? <PlugDetails view={view} /> : view.entities && <HomeConnectParts view={view} />}
      </StyledBody>
    </Popup>
  );
};

export default memo(AppliancePopup);
