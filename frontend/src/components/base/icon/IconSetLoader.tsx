import { useEffect } from 'react';
import { useConnection } from '../../../hooks/useHa';
import { loadIconResources, type LovelaceResource } from '../../../lib/iconResources';

/**
 * Loads the custom icon sets installed as dashboard resources into the panel
 * once it is connected (see lib/iconResources). Draws nothing.
 */
const IconSetLoader: React.FC<{ base: string }> = ({ base }) => {
  const connection = useConnection();
  useEffect(() => {
    if (!connection) return;
    void loadIconResources(() => connection.sendMessagePromise<LovelaceResource[]>({ type: 'lovelace/resources' }), base);
  }, [connection, base]);
  return null;
};

export default IconSetLoader;
