import { memo, useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Icon from '../../base/icon/Icon';
import { StyledFacts } from '../WeatherFacts.styled';
import { useConnection, useEntity, useLanguage, useT } from '../../../hooks/useHa';
import type { ApplianceView } from '../../../hooks/useAppliance';
import { formatTime } from '../../../lib/format';
import { formatDuration } from '../../../lib/appliance';
import { powerScale, type PlugPhase } from '../../../lib/plug';

/*
 * An appliance behind a smart plug, up close: this run's power over the
 * program it is taken for, its phases, and what was learned -- all from
 * Better Mobile Dashboard, which learns the programs (its
 * plug_appliance.py; mirrored from its components/appliance/PlugDetails.tsx).
 * Nothing here switches the plug: cut mid-run, the appliance would stop.
 */

/** Better Mobile Dashboard's `plug/run`: the run under way, minute by minute, beside the program it is taken for. */
export interface RunView {
  running: boolean;
  profile: number[];
  elapsed: number | null;
  position: number | null;
  program: { id: string; minutes: number; profile: number[]; phases: [number, number, string][] } | null;
  /** The last run's watts per minute, while none runs. */
  last: number[];
}

const StyledPlug = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.1)};

  .note {
    display: flex;
    gap: ${u(0.7)};
    align-items: flex-start;
    font-size: ${u(0.95)};
    line-height: 1.4;
    color: ${({ theme }) => theme.text.secondary};
  }

  .note .icon {
    flex: none;
    font-size: ${u(1.3)};
  }

  .curve {
    display: flex;
    flex-direction: column;
    gap: ${u(0.5)};
  }

  .curve svg {
    display: block;
    width: 100%;
    height: ${u(9)};
    overflow: visible;
  }

  .legend {
    display: flex;
    gap: ${u(1.2)};
    font-size: ${u(0.85)};
    color: ${({ theme }) => theme.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
  }

  .legend i {
    width: ${u(1.2)};
    height: ${u(0.35)};
    border-radius: ${u(0.2)};
    background: var(--appliance-color);
  }

  .legend i.expected {
    background: ${({ theme }) => theme.text.muted};
  }

  .phases {
    position: relative;
    height: ${u(2.2)};
  }

  .phases span {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${u(0.6)};
    font-size: ${u(0.8)};
    white-space: nowrap;
    color: ${({ theme }) => theme.text.secondary};
    background: ${({ theme }) => theme.bubble.background};
  }

  .phases span[data-now='true'] {
    color: ${({ theme }) => theme.text.primary};
    background: color-mix(in srgb, var(--appliance-color) 26%, transparent);
  }
`;

/** The run and the program it is taken for, asked again each minute while the details are open, and when the status changes. */
function useRun(applianceId: string, stamp: string): RunView | null {
  const connection = useConnection();
  const [run, setRun] = useState<RunView | null>(null);
  useEffect(() => {
    if (!connection) return;
    let alive = true;
    const load = () =>
      connection
        .sendMessagePromise<RunView>({ type: 'better_mobile_dashboard/plug/run', appliance: applianceId })
        .then(view => alive && setRun(view))
        .catch(() => alive && setRun(null));
    void load();
    const timer = window.setInterval(load, 60_000);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, applianceId, stamp]);
  return run;
}

const WIDTH = 300;
const HEIGHT = 100;

/** A run's watts as a line: each minute held as a step, as the plug reported it; closed to the floor for the fill under it. */
const runPath = (values: number[], at: (index: number) => number, y: (watts: number) => number, close: boolean): string => {
  if (!values.length) return '';
  const start = `${at(0).toFixed(1)},${y(values[0]).toFixed(1)}`;
  const line = `M ${start} ${values.map((value, index) => `H ${at(index + 1).toFixed(1)} V ${y(values[index + 1] ?? value).toFixed(1)}`).join(' ')}`;
  return close ? `${line} V ${HEIGHT} H ${at(0).toFixed(1)} Z` : line;
};

/**
 * The run's power, minute by minute, over the program it is taken for --
 * shifted to the clock by as much as this run is ahead or behind -- with the
 * program's phases under it and the minute it is at now.
 */
const Curve: React.FC<{ run: RunView }> = memo(({ run }) => {
  const t = useT();
  const theme = useTheme();
  const shift = run.position !== null && run.elapsed !== null ? run.position - run.elapsed : 0;
  const expected = run.program?.profile ?? [];
  const own = run.running ? run.profile : run.last;
  const total = Math.max(own.length, expected.length - shift, (run.elapsed ?? 0) + 5, 10);
  const max = Math.max(...own, ...expected, 100);
  const x = (minute: number) => (Math.max(0, minute) / total) * WIDTH;
  const y = (watts: number) => HEIGHT - powerScale(watts, max) * (HEIGHT - 4);
  const phases = (run.program?.phases ?? []).map(([start, end, key]) => ({ start: start - shift, end: end - shift, key }));
  const now = run.elapsed;
  const phaseName = (key: string) => t(`plug_phase_${key as PlugPhase}`);
  return (
    <div className='curve'>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio='none' aria-label={t('plug_curve')} role='img'>
        {expected.length > 0 && <path d={runPath(expected, i => x(i - shift), y, true)} style={{ fill: theme.bubble.background }} />}
        {expected.length > 0 && (
          <path
            d={runPath(expected, i => x(i - shift), y, false)}
            fill='none'
            style={{ stroke: theme.text.muted }}
            strokeWidth={1}
            strokeDasharray='3 3'
            vectorEffect='non-scaling-stroke'
          />
        )}
        {own.length > 0 && (
          <path d={runPath(own, x, y, true)} style={{ fill: 'color-mix(in srgb, var(--appliance-color) 22%, transparent)' }} />
        )}
        {own.length > 0 && (
          <path
            d={runPath(own, x, y, false)}
            fill='none'
            style={{ stroke: 'var(--appliance-color)' }}
            strokeWidth={2}
            vectorEffect='non-scaling-stroke'
          />
        )}
        {run.running && now !== null && (
          <line
            x1={x(now)}
            x2={x(now)}
            y1={0}
            y2={HEIGHT}
            style={{ stroke: theme.text.secondary }}
            strokeWidth={1}
            vectorEffect='non-scaling-stroke'
          />
        )}
      </svg>
      {phases.length > 0 && (
        <div className='phases'>
          {phases.map(phase => (
            <span
              key={phase.key}
              data-now={run.running && now !== null && now >= phase.start && now < phase.end}
              style={{
                left: `calc(${(x(phase.start) / WIDTH) * 100}% + 1px)`,
                width: `calc(${((x(phase.end) - x(phase.start)) / WIDTH) * 100}% - 2px)`,
              }}
              title={phaseName(phase.key)}
            >
              {x(phase.end) - x(phase.start) > 28 ? phaseName(phase.key) : ''}
            </span>
          ))}
        </div>
      )}
      <div className='legend'>
        <span>
          <i />
          {run.running ? t('plug_this_run') : t('plug_last_run')}
        </span>
        {expected.length > 0 && (
          <span>
            <i className='expected' />
            {t('plug_expected')}
          </span>
        )}
      </div>
    </div>
  );
});

const kwh = (wh: number, language: string) =>
  `${(wh / 1000).toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kWh`;

/** What an appliance behind a smart plug can tell: learned from its power, not reported by the machine itself. */
const PlugDetails: React.FC<{ view: ApplianceView }> = ({ view }) => {
  const t = useT();
  const language = useLanguage();
  const info = view.plug!;
  const power = useEntity(info.powerEntity);
  const run = useRun(info.applianceId, `${view.status}|${info.programNumber ?? ''}`);
  const running = view.status === 'running';
  const last = info.lastRun;
  const facts: { icon: string; label: string; value: string }[] = [];
  if (running && info.elapsed !== null)
    facts.push({ icon: 'mdi:timer-outline', label: t('plug_elapsed'), value: formatDuration(info.elapsed) });
  if (running && info.energy !== null)
    facts.push({ icon: 'mdi:lightning-bolt', label: t('plug_energy_run'), value: kwh(info.energy, language) });
  if (power && Number.isFinite(Number(power.state)) && !['unknown', 'unavailable', ''].includes(power.state)) {
    facts.push({ icon: 'mdi:flash-outline', label: t('plug_power_now'), value: `${Math.round(Number(power.state))} W` });
  }
  if (info.learnedRuns > 0) {
    facts.push({ icon: 'mdi:school-outline', label: t('plug_recognised'), value: t('plug_learned_from', { runs: info.learnedRuns }) });
  }
  if (last && !running) {
    facts.push({
      icon: 'mdi:history',
      label: t('plug_last_run'),
      value: `${formatTime(last.end, language)} · ${formatDuration(last.minutes)} · ${kwh(last.energy, language)}`,
    });
  }
  return (
    <StyledPlug>
      {running && info.learning && (
        <div className='note'>
          <Icon className='icon' icon='mdi:school-outline' />
          <span>{info.learnedRuns > 0 ? t('plug_learning_hint') : t('plug_new_hint')}</span>
        </div>
      )}
      {run && (run.running ? run.profile.length > 0 : run.last.length > 0) && <Curve run={run} />}
      {facts.length > 0 && (
        <StyledFacts>
          {facts.map(fact => (
            <div key={fact.label}>
              <Icon className='icon' icon={fact.icon} />
              <span className='label'>{fact.label}</span>
              <span className='value'>{fact.value}</span>
            </div>
          ))}
        </StyledFacts>
      )}
    </StyledPlug>
  );
};

export default memo(PlugDetails);
