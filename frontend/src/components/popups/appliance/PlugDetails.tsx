import { memo, useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { u } from '../../../themes/default.theme';
import Icon from '../../base/icon/Icon';
import { StyledFacts } from '../WeatherFacts.styled';
import { useConnection, useEntity, useLanguage, useT } from '../../../hooks/useHa';
import type { ApplianceView } from '../../../hooks/useAppliance';
import { formatTime } from '../../../lib/format';
import { formatDuration } from '../../../lib/appliance';
import { powerScale, type PlugInfo, type PlugPhaseRange } from '../../../lib/plug';

/*
 * An appliance behind a smart plug, up close, as WashData learned it: this
 * run's power over the curve WashData expects of the program, its phases,
 * and what it reports. WashData's own websocket API gives the traces (not
 * admin-only); its entities the rest. Mirrored from Better Mobile Dashboard's
 * components/appliance/PlugDetails.tsx: keep the two alike. Nothing here
 * switches the plug: cut mid-run, the appliance would stop.
 */

/** A run's power as WashData keeps it: seconds from the start, watts. */
type Trace = [number, number][];

interface RunView {
  running: boolean;
  own: Trace;
  /** Where the program is expected to go, on this run's clock. */
  expected: Trace;
  /** Seconds into the run, while it runs. */
  elapsed: number | null;
  /** Seconds the run takes, start to end, as far as it is known. */
  length: number;
}

const StyledPlug = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(1.2)};

  .note {
    display: flex;
    gap: ${u(0.7)};
    align-items: flex-start;
    font-size: ${u(0.98)};
    line-height: 1.4;
    color: ${({ theme }) => theme.text.secondary};
  }

  .note .icon {
    flex: none;
    display: inline-flex;
    font-size: ${u(1.3)};
    margin-top: ${u(0.1)};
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
    font-size: ${u(0.88)};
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

  .legend .percent {
    margin-left: auto;
    font-variant-numeric: tabular-nums;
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

interface PowerHistory {
  cycle_active: boolean;
  cycle_elapsed_s: number;
  live: Trace;
}

interface CyclePowerData {
  samples: Trace;
  expected?: Trace | null;
  full_duration_s: number;
}

const trace = (value: unknown): Trace =>
  Array.isArray(value)
    ? value.filter((point): point is [number, number] => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]))
    : [];

/** WashData's curve of the program, stretched to the run's expected length, so it ends when the run is expected to. */
function stretched(info: PlugInfo, seconds: number | null): { expected: Trace; phases: PlugPhaseRange[] } {
  const reference = info.reference;
  if (!reference) return { expected: [], phases: [] };
  const factor = seconds && seconds > 0 ? seconds / reference.seconds : 1;
  // Phases given as parts of the run rather than seconds.
  const fraction = info.phases.length > 0 && info.phases.every(phase => phase.end <= 1.001);
  const scale = (offset: number) => (fraction ? offset * reference.seconds : offset) * factor;
  return {
    expected: reference.points.map(([offset, watts]) => [offset * factor, watts]),
    phases: info.phases.map(phase => ({ ...phase, start: scale(phase.start), end: scale(phase.end) })),
  };
}

/**
 * The run under way from WashData's live trace, or, while none runs, its
 * last one with the curve it was matched to -- kept fresh while the sheet
 * is open.
 */
function useRun(info: PlugInfo, running: boolean, stamp: string | undefined): RunView | null {
  const connection = useConnection();
  const [run, setRun] = useState<RunView | null>(null);
  const entry = info.entities.entry;
  const total = info.total;
  useEffect(() => {
    if (!entry || !connection) return;
    let alive = true;
    const live = async (): Promise<RunView | null> => {
      const history = await connection.sendMessagePromise<PowerHistory>({ type: 'ha_washdata/get_power_history', entry_id: entry });
      if (!history.cycle_active) return null;
      const own = trace(history.live);
      const elapsed = history.cycle_elapsed_s;
      const length = total ? total * 60 : 0;
      return { running: true, own, expected: [], elapsed, length };
    };
    const last = async (): Promise<RunView | null> => {
      type Cycle = { id?: string; start_time?: string };
      const cycles = await connection.sendMessagePromise<{ cycles?: Cycle[]; backfill_cycles?: Cycle[] }>({
        type: 'ha_washdata/get_device_cycles',
        entry_id: entry,
        limit: 1,
      });
      // The newest run, recorded or imported from the recorder's history.
      const newest = [cycles.cycles?.[0], cycles.backfill_cycles?.[0]]
        .filter((cycle): cycle is Cycle => !!cycle?.id)
        .sort((a, b) => Date.parse(b.start_time ?? '') - Date.parse(a.start_time ?? ''));
      const id = newest[0]?.id;
      if (!id) return null;
      const data = await connection.sendMessagePromise<CyclePowerData>({
        type: 'ha_washdata/get_cycle_power_data',
        entry_id: entry,
        cycle_id: id,
      });
      const own = trace(data.samples);
      return { running: false, own, expected: trace(data.expected), elapsed: null, length: data.full_duration_s };
    };
    const load = () => (running ? live() : last()).then(view => alive && setRun(view)).catch(() => alive && setRun(null));
    void load();
    const timer = running ? window.setInterval(load, 30_000) : undefined;
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, [connection, entry, running, total, stamp]);
  return run;
}

const WIDTH = 300;
const HEIGHT = 100;

/** A trace as a line of steps, each reading held until the next, as the plug reported it. */
const path = (points: Trace, x: (seconds: number) => number, y: (watts: number) => number, close: boolean): string => {
  if (!points.length) return '';
  const line = `M ${x(points[0][0]).toFixed(1)},${y(points[0][1]).toFixed(1)} ${points
    .slice(1)
    .map(([offset, watts]) => `H ${x(offset).toFixed(1)} V ${y(watts).toFixed(1)}`)
    .join(' ')}`;
  return close ? `${line} V ${HEIGHT} H ${x(points[0][0]).toFixed(1)} Z` : line;
};

/**
 * The run's power over the curve WashData expects of the program, with how
 * far it has come: what is behind it lit, the rest still to come, and the
 * minute it is at now and the one it is expected to end at marked.
 */
const Curve: React.FC<{ run: RunView; info: PlugInfo; progress: number | null }> = memo(({ run, info, progress }) => {
  const t = useT();
  const theme = useTheme();
  const shaped = run.running ? stretched(info, run.length || null) : { expected: run.expected, phases: [] };
  const expected = shaped.expected;
  const now = run.elapsed;
  const end = run.running && now !== null && progress !== null && progress > 0 && !run.length ? now / (progress / 100) : run.length;
  const total = Math.max(run.own.at(-1)?.[0] ?? 0, expected.at(-1)?.[0] ?? 0, end, (now ?? 0) + 300, 600);
  const max = Math.max(...run.own.map(point => point[1]), ...expected.map(point => point[1]), 100);
  const x = (seconds: number) => (Math.max(0, seconds) / total) * WIDTH;
  const y = (watts: number) => HEIGHT - powerScale(watts, max) * (HEIGHT - 4);
  const phases = shaped.phases;
  return (
    <div className='curve'>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio='none' aria-label={t('plug_curve')} role='img'>
        {run.running && now !== null && (
          // What is left of the run, shaded behind the curves.
          <rect x={x(now)} y={0} width={Math.max(0, x(end || total) - x(now))} height={HEIGHT} style={{ fill: theme.bubble.background }} />
        )}
        {expected.length > 0 && <path d={path(expected, x, y, true)} style={{ fill: theme.bubble.background }} />}
        {expected.length > 0 && (
          <path
            d={path(expected, x, y, false)}
            fill='none'
            style={{ stroke: theme.text.muted }}
            strokeWidth={1}
            strokeDasharray='3 3'
            vectorEffect='non-scaling-stroke'
          />
        )}
        {run.own.length > 0 && (
          <path d={path(run.own, x, y, true)} style={{ fill: 'color-mix(in srgb, var(--appliance-color) 22%, transparent)' }} />
        )}
        {run.own.length > 0 && (
          <path
            d={path(run.own, x, y, false)}
            fill='none'
            style={{ stroke: 'var(--appliance-color)' }}
            strokeWidth={2}
            vectorEffect='non-scaling-stroke'
          />
        )}
        {run.running && end > 0 && (
          <line
            x1={x(end)}
            x2={x(end)}
            y1={0}
            y2={HEIGHT}
            style={{ stroke: theme.text.muted }}
            strokeWidth={1}
            strokeDasharray='2 3'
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
              key={`${phase.name}-${phase.start}`}
              data-now={run.running && now !== null && now >= phase.start && now < phase.end}
              style={{
                left: `calc(${(x(phase.start) / WIDTH) * 100}% + 1px)`,
                width: `calc(${((x(phase.end) - x(phase.start)) / WIDTH) * 100}% - 2px)`,
              }}
              title={phase.name}
            >
              {x(phase.end) - x(phase.start) > 34 ? phase.name : ''}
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
        {run.running && progress !== null && <span className='percent'>{Math.round(progress)} %</span>}
      </div>
    </div>
  );
});

const kwh = (value: number, language: string) =>
  `${value.toLocaleString(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kWh`;

/** What an appliance behind a smart plug can tell, as WashData learned it: not measured by the machine itself. */
const PlugDetails: React.FC<{ view: ApplianceView }> = ({ view }) => {
  const t = useT();
  const language = useLanguage();
  const info = view.plug!;
  const power = useEntity(info.entities.power);
  const running = view.busy;
  const run = useRun(info, running, `${view.status}|${view.program ?? ''}`);
  const last = info.lastRun;
  const facts: { icon: string; label: string; value: string }[] = [];
  if (running && info.elapsed !== null)
    facts.push({ icon: 'mdi:timer-outline', label: t('plug_elapsed'), value: formatDuration(info.elapsed) });
  if (power && !['unknown', 'unavailable'].includes(power.state)) {
    facts.push({ icon: 'mdi:flash-outline', label: t('plug_power_now'), value: `${Math.round(Number(power.state))} W` });
  }
  if (running && info.projected !== null)
    facts.push({ icon: 'mdi:lightning-bolt', label: t('plug_energy_projected'), value: kwh(info.projected, language) });
  if (last && !running) {
    const parts = [formatTime(last.start, language)];
    if (last.minutes !== null) parts.push(formatDuration(last.minutes));
    if (last.energy !== null) parts.push(kwh(last.energy, language));
    facts.push({ icon: 'mdi:history', label: t('plug_last_run'), value: parts.join(' · ') });
  }
  if (info.cycles !== null && info.cycles > 0)
    facts.push({ icon: 'mdi:counter', label: t('plug_runs'), value: info.cycles.toLocaleString(language) });
  return (
    <StyledPlug>
      {running && info.learning && (
        <div className='note'>
          <Icon className='icon' icon='mdi:school-outline' />
          <span>{t('plug_learning_hint')}</span>
        </div>
      )}
      {run && run.own.length > 0 && <Curve run={run} info={info} progress={view.progress} />}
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
