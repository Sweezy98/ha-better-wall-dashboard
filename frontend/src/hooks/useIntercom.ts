import { useMemo } from 'react';
import { useHass } from '@hakit/core';
import { intercomEntities, withoutDevice, type IntercomEntities } from '../lib/intercom';
import { useEntity, useT } from './useHa';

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
