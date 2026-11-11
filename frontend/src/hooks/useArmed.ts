import { useEffect, useState } from 'react';

/** How long a button that asks for a second tap waits for it. */
const ARMED_MS = 4000;

/**
 * A press that only counts on a second tap within a few seconds -- so a brush
 * against the tablet does not restart the house or open the front door.
 * `press` arms it the first time and runs `action` the second.
 */
export function useArmed(action: () => void, needed = true): { armed: boolean; press: () => void } {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!armed) return;
    const timer = window.setTimeout(() => setArmed(false), ARMED_MS);
    return () => window.clearTimeout(timer);
  }, [armed]);
  const press = () => {
    if (needed && !armed) {
      setArmed(true);
      return;
    }
    setArmed(false);
    action();
  };
  return { armed, press };
}
