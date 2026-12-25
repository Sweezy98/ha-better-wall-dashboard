import type { DefaultTheme } from 'styled-components';
import { useLanguage, useT } from '../../../../hooks/useHa';
import type { ApplianceView } from '../../../../hooks/useAppliance';
import { formatTime } from '../../../../lib/format';
import { formatDuration, type ApplianceKind, type ApplianceStatus } from '../../../../lib/appliance';
import type { TranslationKey } from '../../../../lib/i18n';

export const STATUS_WORDS: Record<ApplianceStatus, TranslationKey> = {
  off: 'off',
  ready: 'appliance_ready',
  delayed: 'appliance_delayed',
  running: 'appliance_running',
  paused: 'appliance_paused',
  attention: 'appliance_attention',
  finished: 'appliance_finished',
  error: 'appliance_error',
  aborting: 'appliance_aborting',
  unknown: 'unknown',
};

/** The colour an appliance is lit in: blue while it works, green when done, amber or red when it wants somebody. */
export function applianceColor(status: ApplianceStatus, theme: DefaultTheme): string {
  if (status === 'finished') return theme.colors.success;
  if (status === 'attention' || status === 'paused' || status === 'delayed') return theme.colors.warm;
  if (status === 'error' || status === 'aborting') return theme.colors.alert;
  return theme.colors.accent;
}

/** The appliance's own icon, for the details' header. */
export const APPLIANCE_ICONS: Record<ApplianceKind, string> = {
  dishwasher: 'mdi:dishwasher',
  washer: 'mdi:washing-machine',
  dryer: 'mdi:tumble-dryer',
};

/** What a tile says under its picture: "1:25 left", "Starts 03:00", "Done". */
export function useApplianceState(view: ApplianceView): string {
  const t = useT();
  const language = useLanguage();
  if (view.plug) {
    // Known from its plug: while WashData is still sure of no program there
    // is no time left to give, so how long it has run instead.
    if (!view.online) return t('unavailable');
    if (view.status === 'running' && view.remaining !== null) return t('appliance_left', { time: formatDuration(view.remaining) });
    if (view.status === 'running' && view.plug.elapsed !== null) return t('plug_running_for', { time: formatDuration(view.plug.elapsed) });
    const last = view.plug.lastRun;
    if (view.status === 'finished' && last?.minutes != null)
      return t('plug_done_at', { time: formatTime(new Date(last.start.getTime() + last.minutes * 60_000), language) });
    return t(STATUS_WORDS[view.status]);
  }
  if (!view.entities) return t('not_found');
  if (!view.online) return t('unavailable');
  if (view.status === 'running' && view.remaining !== null) return t('appliance_left', { time: formatDuration(view.remaining) });
  if (view.status === 'delayed' && view.at) return t('appliance_starts_at', { time: formatTime(view.at, language) });
  if (view.doorOpen && !view.busy) return t('appliance_door_open');
  return t(STATUS_WORDS[view.status]);
}
