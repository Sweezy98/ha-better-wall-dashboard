import { useMemo, useState } from 'react';
import { useHass } from '@hakit/core';
import { intercomEntities, isRinging, isWaking, stateTime, withoutDevice, type IntercomEntities } from '../lib/intercom';
import { formatRelative, missingState } from '../lib/format';
import { useEntity, useLanguage, useT } from './useHa';
import { useTick } from './useNow';

/**
 * The Fermax Blue intercom behind a camera, or null. Compared as text, so a
 * tile re-renders when the intercom's entities change, not on every state.
 */
export function useIntercom(cameraId: string | undefined): IntercomEntities | null {
  const found = useHass(state => JSON.stringify(cameraId ? intercomEntities(cameraId, state.entitiesRegistryDisplay) : null));
  return useMemo(() => JSON.parse(found) as IntercomEntities | null, [found]);
}

/** A door's name without the intercom's: "Open Street" rather than "Home Open Street". */
export function useDoorName(doorId: string, cameraId: string): string {
  const t = useT();
  const door = useEntity(doorId)?.attributes.friendly_name as string | undefined;
  const camera = useEntity(cameraId)?.attributes.friendly_name as string | undefined;
  if (!door) return t('intercom_open_door');
  return camera ? withoutDevice(door, camera) : door;
}

export interface IntercomStatus {
  entities: IntercomEntities | null;
  /** The camera's own name. */
  name: string | undefined;
  /** How it is, in a few words: "Ringing", "Live", "Rang 5 minutes ago". */
  state: string;
  ringing: boolean;
  streaming: boolean;
  /** Streaming, or waking to: the camera's MJPEG then shows more than its last picture. */
  live: boolean;
  /** The doorbell's state, which changes with every ring. */
  ring: string | undefined;
}

/** How the intercom behind a camera is, as a tile or a button shows it. */
export function useIntercomStatus(cameraId: string | undefined): IntercomStatus {
  const t = useT();
  const language = useLanguage();
  const entities = useIntercom(cameraId);
  const camera = useEntity(cameraId);
  const doorbell = useEntity(entities?.doorbell);
  const lastCall = useEntity(entities?.lastCall);
  const connection = useEntity(entities?.connection);
  const preview = useEntity(entities?.preview);
  const now = useTick(5000);
  const ring = doorbell?.state;
  const ringing = isRinging(ring, now);
  const streaming = camera?.state === 'streaming';
  const rang = stateTime(lastCall?.state ?? ring);
  const missing = missingState(camera?.state);
  const state = !camera
    ? t('not_found')
    : connection?.state === 'off'
      ? t('intercom_offline')
      : ringing
        ? t('intercom_ringing')
        : streaming
          ? t('intercom_live')
          : missing
            ? t(missing)
            : rang
              ? t('intercom_rang', { time: formatRelative(rang, language, now) })
              : t('intercom_never');
  const name = camera?.attributes.friendly_name as string | undefined;
  const live = streaming || isWaking(preview?.state, now, camera?.last_changed);
  return { entities, name, state, ringing, streaming, live, ring };
}

/**
 * Whether the intercom's popup shows: opened by hand, or by a ring when
 * `openOnRing`. A ring opens it once: the one there when this came up, or
 * the one it was closed on, does not again.
 */
export function useRingPopup(status: IntercomStatus, openOnRing: boolean): { shown: boolean; show: () => void; close: () => void } {
  const [open, setOpen] = useState(false);
  const [seenRing, setSeenRing] = useState(status.ring);
  return {
    shown: open || (openOnRing && status.ringing && status.ring !== seenRing),
    show: () => setOpen(true),
    close: () => {
      setOpen(false);
      setSeenRing(status.ring);
    },
  };
}
