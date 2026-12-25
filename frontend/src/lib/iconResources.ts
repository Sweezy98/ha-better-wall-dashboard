/**
 * Custom icon sets the user installed as dashboard resources -- the Hue icons
 * (hass-hue-icons), custom-brand-icons, Better Lighting's -- loaded into this
 * page too.
 *
 * Home Assistant loads a dashboard's resources only for its Lovelace
 * dashboards, never for a custom panel. Opened straight on the panel, as a
 * wall tablet does, `ha-icon` then has no such set and draws "hue:..." as
 * nothing; opened after a dashboard, it happened to work. So the panel asks
 * for the resources itself and loads those that are icon sets -- told by
 * their file name -- and not the cards, which are the dashboard's business.
 */

export interface LovelaceResource {
  url: string;
  type?: string;
}

/** The file a resource's URL names, without its query: "hass-hue-icons.js". */
const fileName = (url: string): string => url.split(/[?#]/)[0].split('/').pop() ?? '';

/** Whether a resource is an icon set by its name: "icons" in it, and no card. */
export function isIconResource(resource: LovelaceResource): boolean {
  const name = fileName(resource.url).toLowerCase();
  return (resource.type ?? 'module') !== 'css' && /icon/.test(name) && !/card/.test(name) && /\.m?js$/.test(name);
}

// Bumped once the sets are in, so icons drawn before draw again (see Icon).
let version = 0;
const listeners = new Set<() => void>();

export const iconSetsVersion = (): number => version;

export function onIconSets(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

let loading: Promise<void> | null = null;

/** A plain script, once: Home Assistant's own loader may have added it already. */
function addScript(src: string): Promise<void> {
  if (document.querySelector(`script[src="${CSS.escape(src)}"]`)) return Promise.resolve();
  return new Promise(resolve => {
    const script = Object.assign(document.createElement('script'), { src, async: true });
    script.onload = script.onerror = () => resolve();
    document.head.append(script);
  });
}

/**
 * Asks Home Assistant for the dashboard resources and loads the icon sets
 * among them, once per page. Any that fails is left out: its names stay
 * empty, as before, and nothing else waits on it.
 */
export function loadIconResources(ask: () => Promise<LovelaceResource[]>, base: string): Promise<void> {
  loading ??= (async () => {
    let resources: LovelaceResource[];
    try {
      resources = await ask();
    } catch {
      return;
    }
    const sets = (Array.isArray(resources) ? resources : []).filter(
      resource => typeof resource?.url === 'string' && isIconResource(resource)
    );
    if (!sets.length) return;
    await Promise.all(
      sets.map(resource => {
        const url = new URL(resource.url, base).href;
        // A module already imported by a dashboard is the same module: the
        // browser hands it back rather than running it again.
        return resource.type === 'js'
          ? addScript(url)
          : import(/* @vite-ignore */ url).then(
              () => undefined,
              () => undefined
            );
      })
    );
    version += 1;
    listeners.forEach(listener => listener());
  })();
  return loading;
}
